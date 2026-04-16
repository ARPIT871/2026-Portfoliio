"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseOpacity: number;
}

interface Pulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
}

export default function DotNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let dots: Dot[] = [];
    const mouse = { x: -9999, y: -9999 };
    const pulses: Pulse[] = [];
    let lastPulseTime = 0;

    // Config — fewer dots on mobile
    const isMobile = window.innerWidth < 768;
    const DOT_COUNT = isMobile ? 45 : 75;
    const BASE_CONN_DIST = isMobile ? 80 : 120;
    const ACTIVE_CONN_DIST = isMobile ? 150 : 240;
    const MOUSE_RADIUS = 280;
    const PULSE_INTERVAL = 4500;
    const PULSE_SPEED = 3;
    const PULSE_WIDTH = 140;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initDots = () => {
      dots = [];
      for (let i = 0; i < DOT_COUNT; i++) {
        dots.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 1.5 + 1,
          baseOpacity: Math.random() * 0.15 + 0.08,
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const animate = (time: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      // --- Pulse lifecycle ---
      if (time - lastPulseTime > PULSE_INTERVAL) {
        lastPulseTime = time;
        pulses.push({
          x: cw * (0.25 + Math.random() * 0.5),
          y: ch * (0.25 + Math.random() * 0.5),
          radius: 0,
          maxRadius: Math.sqrt(cw * cw + ch * ch) * 0.75,
        });
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].radius += PULSE_SPEED;
        if (pulses[i].radius > pulses[i].maxRadius) {
          pulses.splice(i, 1);
        }
      }

      // Draw pulse rings
      for (const p of pulses) {
        const life = 1 - p.radius / p.maxRadius;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 0, 0, ${0.1 * life})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // --- Update dot positions ---
      for (const dot of dots) {
        // Brownian drift
        dot.vx += (Math.random() - 0.5) * 0.04;
        dot.vy += (Math.random() - 0.5) * 0.04;
        dot.vx *= 0.998;
        dot.vy *= 0.998;

        // Speed cap
        const speed = Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
        if (speed > 0.6) {
          dot.vx = (dot.vx / speed) * 0.6;
          dot.vy = (dot.vy / speed) * 0.6;
        }

        dot.x += dot.vx;
        dot.y += dot.vy;

        // Wrap around edges
        if (dot.x < -20) dot.x += cw + 40;
        if (dot.x > cw + 20) dot.x -= cw + 40;
        if (dot.y < -20) dot.y += ch + 40;
        if (dot.y > ch + 20) dot.y -= ch + 40;
      }

      // --- Compute per-dot activation (0 = scattered, 1 = fully connected) ---
      const activation = new Float32Array(dots.length);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Mouse proximity activation
        const md = Math.sqrt((d.x - mouse.x) ** 2 + (d.y - mouse.y) ** 2);
        if (md < MOUSE_RADIUS) {
          activation[i] = Math.max(activation[i], (1 - md / MOUSE_RADIUS) ** 0.6);
        }

        // Pulse wavefront activation
        for (const p of pulses) {
          const pd = Math.sqrt((d.x - p.x) ** 2 + (d.y - p.y) ** 2);
          const waveDist = Math.abs(pd - p.radius);
          if (waveDist < PULSE_WIDTH) {
            const life = 1 - p.radius / p.maxRadius;
            const wave = (1 - waveDist / PULSE_WIDTH) * life;
            activation[i] = Math.max(activation[i], wave * 0.85);
          }
        }
      }

      // --- Draw connections ---
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const pairAct = Math.max(activation[i], activation[j]);
          const connDist =
            BASE_CONN_DIST + pairAct * (ACTIVE_CONN_DIST - BASE_CONN_DIST);

          if (dist < connDist) {
            const distFactor = 1 - dist / connDist;
            // Subtle base lines + bright active lines
            const opacity = distFactor * (0.025 + pairAct * 0.35);
            const lineWidth = 0.3 + pairAct * 1.5;

            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
          }
        }
      }

      // --- Cursor glow across full hero ---
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_RADIUS);
        grad.addColorStop(0, "rgba(0, 0, 0, 0.07)");
        grad.addColorStop(0.5, "rgba(0, 0, 0, 0.03)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, MOUSE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // --- Draw dots ---
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const a = activation[i];

        const r = d.radius * (1 + a * 1.5);
        const opacity = d.baseOpacity + a * (0.8 - d.baseOpacity);

        // Outer glow when active
        if (a > 0.15) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, r + 6 * a, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 0, 0, ${a * 0.06})`;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
        ctx.fill();

        // Bright center spark when highly active
        if (a > 0.5) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(a - 0.5) * 0.5})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(animate);
    };

    resize();
    initDots();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
    />
  );
}
