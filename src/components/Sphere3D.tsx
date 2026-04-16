"use client";

import { useEffect, useRef } from "react";

export default function Sphere3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d")!;

    let w = 0, h = 0, cx = 0, cy = 0, R = 130, animId = 0;
    const FOV = 500;
    const BASE_TILT = 0.35;
    const mouse = { x: -1, y: -1 };

    const tendrils = [
      { incl: 0.3,  off: 0,   spd: 0.012,  col: [0, 255, 255],   lw: 3,   arc: 0.75 },
      { incl: 1.2,  off: 2.0, spd: -0.01,  col: [220, 80, 255],  lw: 2.8, arc: 0.65 },
      { incl: 0.7,  off: 4.0, spd: 0.016,  col: [255, 80, 200],  lw: 2.8, arc: 0.7 },
      { incl: -0.4, off: 1.0, spd: -0.013, col: [100, 180, 255], lw: 2.5, arc: 0.6 },
      { incl: 0.95, off: 3.0, spd: 0.009,  col: [255, 255, 255], lw: 2.2, arc: 0.55 },
      { incl: -0.8, off: 5.0, spd: 0.014,  col: [0, 220, 255],   lw: 2.8, arc: 0.68 },
      { incl: 0.5,  off: 1.5, spd: -0.017, col: [180, 100, 255], lw: 2.5, arc: 0.6 },
      { incl: -0.15,off: 3.5, spd: 0.011,  col: [255, 150, 255], lw: 2.2, arc: 0.5 },
    ];

    interface Pt {
      th: number; ph: number; r: number; vr: number;
      sz: number; col: number[]; life: number; max: number;
    }
    const parts: Pt[] = [];

    function resize() {
      const rect = wrap!.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas!.width = w; canvas!.height = h;
      cx = w / 2; cy = h / 2;
      R = Math.min(w, h) * 0.3;
    }

    function xform(x: number, y: number, z: number, ry: number, tx: number): [number, number, number] {
      const cy1 = y * Math.cos(tx) - z * Math.sin(tx);
      const cz1 = y * Math.sin(tx) + z * Math.cos(tx);
      const cx1 = x * Math.cos(ry) + cz1 * Math.sin(ry);
      const cz2 = -x * Math.sin(ry) + cz1 * Math.cos(ry);
      return [cx1, cy1, cz2];
    }

    function proj(x: number, y: number, z: number): [number, number, number] {
      const s = FOV / (FOV + z + R * 1.5);
      return [x * s + cx, y * s + cy, s];
    }

    function sph(th: number, ph: number, r: number): [number, number, number] {
      return [r * Math.sin(th) * Math.cos(ph), r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)];
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);
      const ry = time * 0.0003;
      const pulse = 0.8 + Math.sin(time * 0.0012) * 0.2;

      const mx = mouse.x > 0 ? (mouse.x - cx) / w : 0;
      const my = mouse.y > 0 ? (mouse.y - cy) / h : 0;
      const tiltX = BASE_TILT + my * 0.25;
      const rotY = ry + mx * 0.3;

      // ══════════ BACKDROP (blue-tinted, matches hero bg #2563EB) ══════════
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2);
      bg.addColorStop(0, "rgba(10,30,120,0.85)");
      bg.addColorStop(0.35, "rgba(15,40,150,0.65)");
      bg.addColorStop(0.65, "rgba(25,60,180,0.3)");
      bg.addColorStop(1, "rgba(37,99,235,0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 2, 0, 6.28);
      ctx.fill();

      // ══════════ CORE GLOW (bright, pulsing) ══════════
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.85);
      cg.addColorStop(0, `rgba(255,255,255,${0.18 * pulse})`);
      cg.addColorStop(0.15, `rgba(200,180,255,${0.14 * pulse})`);
      cg.addColorStop(0.4, `rgba(100,60,220,${0.08 * pulse})`);
      cg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.85, 0, 6.28);
      ctx.fill();

      // ══════════ WIREFRAME SPHERE ══════════
      // Longitude lines
      for (let lon = 0; lon < 16; lon++) {
        const ph = (lon / 16) * 6.28;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const th = (i / 48) * Math.PI;
          let p = sph(th, ph, R);
          p = xform(p[0], p[1], p[2], rotY, tiltX) as [number, number, number];
          const depthA = p[2] < 0 ? 0.2 : 0.06;
          const s = proj(p[0], p[1], p[2]);
          if (i === 0) ctx.moveTo(s[0], s[1]);
          else ctx.lineTo(s[0], s[1]);
        }
        ctx.strokeStyle = "rgba(140,180,255,0.12)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      // Latitude lines
      for (let lat = 1; lat < 8; lat++) {
        const th = (lat / 8) * Math.PI;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const ph = (i / 48) * 6.28;
          let p = sph(th, ph, R);
          p = xform(p[0], p[1], p[2], rotY, tiltX) as [number, number, number];
          const s = proj(p[0], p[1], p[2]);
          if (i === 0) ctx.moveTo(s[0], s[1]);
          else ctx.lineTo(s[0], s[1]);
        }
        ctx.strokeStyle = "rgba(140,180,255,0.12)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Sphere edge ring (bright outline)
      ctx.beginPath();
      ctx.arc(cx, cy, R * proj(0, 0, 0)[2], 0, 6.28);
      ctx.strokeStyle = `rgba(160,200,255,${0.2 + pulse * 0.1})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // ══════════ ENERGY TENDRILS (additive glow) ══════════
      ctx.globalCompositeOperation = "lighter";

      for (const t of tendrils) {
        t.off += t.spd;

        // Pre-compute all projected points for this tendril
        const segs = 80;
        const projected: { x: number; y: number; z: number }[] = [];
        for (let i = 0; i <= segs; i++) {
          const f = i / segs;
          const a = f * 6.28 * t.arc + t.off;
          let px = R * Math.cos(a);
          let py = R * Math.sin(a) * Math.cos(t.incl);
          let pz = R * Math.sin(a) * Math.sin(t.incl);
          px += Math.sin(a * 3 + time * 0.002) * R * 0.06;
          py += Math.cos(a * 5 + time * 0.003) * R * 0.04;
          const tf = xform(px, py, pz, rotY, tiltX);
          const s = proj(tf[0], tf[1], tf[2]);
          projected.push({ x: s[0], y: s[1], z: tf[2] });
        }

        // Draw front (z < 0) and back (z >= 0) as separate smooth paths
        for (const side of [{ front: false, alpha: 0.18 }, { front: true, alpha: 1 }]) {
          const passes = [
            { width: t.lw * 8,   a: 0.02 * side.alpha },
            { width: t.lw * 3.5, a: 0.08 * side.alpha },
            { width: t.lw * 1.5, a: 0.25 * side.alpha },
            { width: t.lw * 0.6, a: 0.75 * side.alpha },
          ];

          for (const pass of passes) {
            ctx.lineWidth = pass.width;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = `rgba(${t.col[0]},${t.col[1]},${t.col[2]},${pass.a * pulse})`;

            ctx.beginPath();
            let drawing = false;
            for (let i = 0; i <= segs; i++) {
              const p = projected[i];
              const isFront = p.z < 0;
              const edge = Math.sin((i / segs) * Math.PI) ** 0.4;
              if (edge < 0.05) { drawing = false; continue; }

              if (isFront === side.front) {
                if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; }
                else ctx.lineTo(p.x, p.y);
              } else {
                drawing = false;
              }
            }
            ctx.stroke();
          }
        }
      }

      // ══════════ HOT SPOTS (bright intersection glows) ══════════
      const hotAngles = [0, 0.9, 1.8, 2.7, 3.6, 4.5, 5.4];
      for (const ha of hotAngles) {
        const th = Math.PI * 0.5 + Math.sin(time * 0.001 + ha) * 0.6;
        const ph = ha + time * 0.0003;
        let p = sph(th, ph, R);
        p = xform(p[0], p[1], p[2], rotY, tiltX) as [number, number, number];
        if (p[2] > R * 0.2) continue;
        const s = proj(p[0], p[1], p[2]);
        const sz = 18 * s[2];
        const g = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], sz);
        g.addColorStop(0, `rgba(255,255,255,${0.35 * pulse})`);
        g.addColorStop(0.3, `rgba(180,140,255,${0.15 * pulse})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s[0], s[1], sz, 0, 6.28);
        ctx.fill();
      }

      // ══════════ PARTICLES ══════════
      if (parts.length < 45 && Math.random() > 0.75) {
        const cols = [[0,255,255],[220,80,255],[255,80,200],[100,180,255],[255,255,255]];
        parts.push({
          th: Math.random() * Math.PI, ph: Math.random() * 6.28,
          r: R + Math.random() * 4,
          vr: 0.2 + Math.random() * 0.4,
          sz: Math.random() * 2.5 + 0.8,
          col: cols[Math.floor(Math.random() * cols.length)],
          life: 0, max: 50 + Math.random() * 100,
        });
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.r += p.vr; p.ph += 0.01; p.life++;
        if (p.life > p.max) { parts.splice(i, 1); continue; }
        let pt = sph(p.th, p.ph, p.r);
        pt = xform(pt[0], pt[1], pt[2], rotY, tiltX) as [number, number, number];
        const s = proj(pt[0], pt[1], pt[2]);
        const a = (1 - p.life / p.max) * (pt[2] < 0 ? 0.8 : 0.2);
        if (a < 0.01) continue;
        // Particle glow
        ctx.beginPath();
        ctx.arc(s[0], s[1], p.sz * s[2] * 3, 0, 6.28);
        ctx.fillStyle = `rgba(${p.col[0]},${p.col[1]},${p.col[2]},${a * 0.1})`;
        ctx.fill();
        // Particle core
        ctx.beginPath();
        ctx.arc(s[0], s[1], p.sz * s[2], 0, 6.28);
        ctx.fillStyle = `rgba(${p.col[0]},${p.col[1]},${p.col[2]},${a})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      // ══════════ ATMOSPHERE HALO ══════════
      const atm = ctx.createRadialGradient(cx, cy, R * 0.88, cx, cy, R * 1.25);
      atm.addColorStop(0, "rgba(120,160,255,0)");
      atm.addColorStop(0.4, `rgba(150,180,255,${0.08 * pulse})`);
      atm.addColorStop(0.7, `rgba(100,120,255,${0.04 * pulse})`);
      atm.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = atm;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, 6.28);
      ctx.fill();

      animId = requestAnimationFrame(draw);
    }

    const onMouse = (e: MouseEvent) => {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -1; mouse.y = -1; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    document.addEventListener("mouseleave", onLeave);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="w-[340px] md:w-[440px] lg:w-[540px] aspect-square">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
