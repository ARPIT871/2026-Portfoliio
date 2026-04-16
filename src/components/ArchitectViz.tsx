"use client";

import { useEffect, useRef } from "react";

/* ── Layout targets (normalized 0-1) ── */
type IconType = "core" | "diamond" | "layers" | "expand" | "arrow" | "wave" | "stack";
const NODES: {
  nx: number; ny: number; r: number;
  label: string; sub?: string;
  center?: boolean; icon: IconType;
}[] = [
  { nx: 0.50, ny: 0.47, r: 38, label: "</>", sub: "ARCHITECT", center: true, icon: "core" },
  { nx: 0.28, ny: 0.13, r: 22, label: "design",  icon: "diamond" },
  { nx: 0.72, ny: 0.13, r: 22, label: "build",   icon: "layers"  },
  { nx: 0.86, ny: 0.50, r: 22, label: "scale",   icon: "expand"  },
  { nx: 0.72, ny: 0.87, r: 22, label: "deploy",  icon: "arrow"   },
  { nx: 0.28, ny: 0.87, r: 22, label: "monitor", icon: "wave"    },
  { nx: 0.14, ny: 0.50, r: 22, label: "infra",   icon: "stack"   },
];

const EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], // spokes
  [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1], // ring
  [1, 4], [2, 5], [3, 6],                           // cross
];

const SYMBOLS = [
  "</>", "{…}", "=>", "()", "[]", "fn()", "api", "!==",
  "&&", "++", "let", "TCP", "SQL", "GET", "ws:", "0x",
];

/* ── Types ── */
interface P {
  x: number; y: number;
  ntx: number; nty: number;
  vx: number; vy: number;
  r: number; a: number;
  label?: string; sub?: string;
  center?: boolean;
  icon?: IconType;
  rot: number; rv: number;
}

function rng(a: number, b: number) { return a + Math.random() * (b - a); }

function rrect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/* HUD-style corner brackets around a rect */
function corner(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, len: number,
) {
  ctx.beginPath();
  // top-left
  ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
  // top-right
  ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
  // bottom-left
  ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
  // bottom-right
  ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
}

/* Small geometric icons drawn at (cx, cy) with a half-size `s` */
function drawIcon(
  ctx: CanvasRenderingContext2D,
  icon: IconType, cx: number, cy: number, s: number,
  stroke: string, fill: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.lineWidth = 1.3;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  switch (icon) {
    case "diamond": {
      ctx.beginPath();
      ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.25, 0, 6.28); ctx.fill();
      break;
    }
    case "layers": {
      ctx.strokeRect(-s * 0.9, -s * 0.6, s * 1.8, s * 0.35);
      ctx.strokeRect(-s * 0.9, -s * 0.1, s * 1.8, s * 0.35);
      ctx.strokeRect(-s * 0.9, s * 0.4,  s * 1.8, s * 0.35);
      break;
    }
    case "expand": {
      const a = s * 0.9, b = s * 0.35;
      ctx.beginPath();
      // four L-arrows in corners
      ctx.moveTo(-a + b, -a); ctx.lineTo(-a, -a); ctx.lineTo(-a, -a + b);
      ctx.moveTo(a - b, -a);  ctx.lineTo(a, -a);  ctx.lineTo(a, -a + b);
      ctx.moveTo(-a, a - b);  ctx.lineTo(-a, a);  ctx.lineTo(-a + b, a);
      ctx.moveTo(a, a - b);   ctx.lineTo(a, a);   ctx.lineTo(a - b, a);
      ctx.stroke();
      break;
    }
    case "arrow": {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(-s * 0.7, -s * 0.1);
      ctx.lineTo(-s * 0.3, -s * 0.1);
      ctx.lineTo(-s * 0.3, s * 0.8);
      ctx.lineTo(s * 0.3, s * 0.8);
      ctx.lineTo(s * 0.3, -s * 0.1);
      ctx.lineTo(s * 0.7, -s * 0.1);
      ctx.closePath(); ctx.stroke();
      break;
    }
    case "wave": {
      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.lineTo(-s * 0.55, 0);
      ctx.lineTo(-s * 0.35, -s * 0.75);
      ctx.lineTo(-s * 0.1, s * 0.6);
      ctx.lineTo(s * 0.15, -s * 0.5);
      ctx.lineTo(s * 0.4, s * 0.3);
      ctx.lineTo(s * 0.6, 0);
      ctx.lineTo(s, 0);
      ctx.stroke();
      break;
    }
    case "stack": {
      ctx.strokeRect(-s * 0.95, -s * 0.7, s * 1.9, s * 0.5);
      ctx.strokeRect(-s * 0.95, s * 0.2, s * 1.9, s * 0.5);
      ctx.beginPath();
      ctx.arc(-s * 0.6, -s * 0.45, s * 0.12, 0, 6.28); ctx.fill();
      ctx.arc(-s * 0.6, s * 0.45,  s * 0.12, 0, 6.28); ctx.fill();
      break;
    }
    case "core":
    default:
      break;
  }
  ctx.restore();
}
function ss(t: number) { const c = t < 0 ? 0 : t > 1 ? 1 : t; return c * c * (3 - 2 * c); }
function d(x1: number, y1: number, x2: number, y2: number) {
  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
}

export default function ArchitectViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d")!;

    let w = 0, h = 0, animId = 0;
    const nodes: P[] = [];
    const dots: P[] = [];
    const syms: P[] = [];
    const mouse = { x: -999, y: -999 };
    const MOUSE_R = 170;
    const t0 = performance.now();
    const CYCLE = 10000;

    function resize() {
      const r = wrap!.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas!.width = w; canvas!.height = h;
    }

    function init() {
      resize();

      nodes.length = 0;
      for (const n of NODES) {
        nodes.push({
          x: rng(0, w), y: rng(0, h),
          ntx: n.nx, nty: n.ny,
          vx: rng(-4, 4), vy: rng(-4, 4),
          r: n.r, a: 1,
          label: n.label, sub: n.sub, center: n.center, icon: n.icon,
          rot: rng(0, 6.28), rv: rng(-0.05, 0.05),
        });
      }

      dots.length = 0;
      for (let i = 0; i < 50; i++) {
        const ang = rng(0, 6.28), dist = rng(0.12, 0.42);
        dots.push({
          x: rng(0, w), y: rng(0, h),
          ntx: 0.5 + Math.cos(ang) * dist,
          nty: 0.47 + Math.sin(ang) * dist,
          vx: rng(-2.5, 2.5), vy: rng(-2.5, 2.5),
          r: rng(1, 3.5), a: rng(0.08, 0.25),
          rot: 0, rv: 0,
        });
      }

      syms.length = 0;
      for (const s of SYMBOLS) {
        syms.push({
          x: rng(0, w), y: rng(0, h),
          ntx: rng(0.05, 0.95), nty: rng(0.05, 0.95),
          vx: rng(-5, 5), vy: rng(-5, 5),
          r: rng(10, 15), a: rng(0.25, 0.55),
          label: s, rot: rng(0, 6.28), rv: rng(-0.07, 0.07),
        });
      }
    }

    function getConn(ph: number) {
      if (ph < 0.28) return 0;
      if (ph < 0.48) return ss((ph - 0.28) / 0.2);
      if (ph < 0.78) return 1;
      if (ph < 0.95) return 1 - ss((ph - 0.78) / 0.17);
      return 0;
    }

    function tick(p: P, chaos: number, ph: number) {
      const tx = p.ntx * w, ty = p.nty * h;

      // Mouse = connector force (overrides chaos locally)
      const md = d(p.x, p.y, mouse.x, mouse.y);
      let mf = 0;
      if (md < MOUSE_R) {
        mf = (1 - md / MOUSE_R) ** 0.5;
        p.vx += (tx - p.x) * mf * 0.09;
        p.vy += (ty - p.y) * mf * 0.09;
        p.vx *= 0.91;
        p.vy *= 0.91;
        p.rot *= 1 - mf * 0.08;
      }

      // Chaos forces
      if (chaos > 0.25 && mf < 0.5) {
        p.vx += rng(-1, 1) * chaos * 0.7;
        p.vy += rng(-1, 1) * chaos * 0.7;
        p.rot += p.rv * chaos * 2;
      }

      // Order pull (quadratic for snap-into-place feel)
      const order = 1 - chaos;
      if (order > 0.08 && mf < 0.3) {
        const pull = order * order * 0.08;
        p.vx += (tx - p.x) * pull;
        p.vy += (ty - p.y) * pull;
        p.rot *= 1 - order * 0.04;
      }

      // Scatter explosion
      if (ph > 0.78 && ph < 0.96 && mf < 0.3) {
        const cx = w * 0.5, cy = h * 0.47;
        const dx = p.x - cx, dy = p.y - cy;
        const dd = Math.sqrt(dx * dx + dy * dy) || 1;
        const push = ss((ph - 0.78) / 0.18) * 2;
        p.vx += (dx / dd) * push;
        p.vy += (dy / dd) * push;
      }

      p.vx *= 0.94;
      p.vy *= 0.94;
      const spd = Math.sqrt(p.vx ** 2 + p.vy ** 2);
      const mx = 2.5 + chaos * 5;
      if (spd > mx) { p.vx = (p.vx / spd) * mx; p.vy = (p.vy / spd) * mx; }

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -40 || p.x > w + 40) p.vx *= -0.7;
      if (p.y < -40 || p.y > h + 40) p.vy *= -0.7;
      p.x = Math.max(-40, Math.min(w + 40, p.x));
      p.y = Math.max(-40, Math.min(h + 40, p.y));
    }

    function frame(time: number) {
      const ph = ((time - t0) % CYCLE) / CYCLE;
      const conn = getConn(ph);
      const chaos = 1 - conn;

      ctx.clearRect(0, 0, w, h);
      for (const p of [...nodes, ...dots, ...syms]) tick(p, chaos, ph);

      // ═══════════ CHAOS VISUALS ═══════════

      // Glitch lines
      if (chaos > 0.12) {
        ctx.lineCap = "round";
        const n = Math.floor(chaos * 30);
        for (let i = 0; i < n; i++) {
          const x = rng(0, w), y = rng(0, h);
          const len = rng(8, 100), ang = rng(0, 6.28);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
          ctx.strokeStyle = `rgba(0,0,0,${rng(0.02, 0.1) * chaos})`;
          ctx.lineWidth = rng(0.3, 1.5);
          ctx.stroke();
        }
      }

      // Broken connections (nodes trying and failing to connect)
      if (chaos > 0.35) {
        ctx.setLineDash([3, 10]);
        for (let k = 0; k < 5; k++) {
          const a = nodes[Math.floor(rng(0, nodes.length))];
          const b = nodes[Math.floor(rng(0, nodes.length))];
          if (a === b) continue;
          const frac = rng(0.15, 0.55);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(a.x + (b.x - a.x) * frac, a.y + (b.y - a.y) * frac);
          ctx.strokeStyle = `rgba(0,0,0,${rng(0.03, 0.13)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // ═══════════ MOUSE-DRIVEN CONNECTIONS ═══════════

      if (mouse.x > 0) {
        for (const [i, j] of EDGES) {
          const mx = (nodes[i].x + nodes[j].x) / 2;
          const my = (nodes[i].y + nodes[j].y) / 2;
          const md = d(mx, my, mouse.x, mouse.y);
          if (md < MOUSE_R * 1.4) {
            const s = ((1 - md / (MOUSE_R * 1.4)) ** 0.5) * Math.max(0.2, chaos);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,0,0,${s * 0.35})`;
            ctx.lineWidth = 0.5 + s * 1.8;
            ctx.stroke();

            // Mouse-area data flow
            if (s > 0.2) {
              const t = ((time / 1500) % 1);
              const fx = nodes[i].x + (nodes[j].x - nodes[i].x) * t;
              const fy = nodes[i].y + (nodes[j].y - nodes[i].y) * t;
              ctx.beginPath();
              ctx.arc(fx, fy, 2 + s * 2, 0, 6.28);
              ctx.fillStyle = `rgba(0,255,136,${s * 0.8})`;
              ctx.fill();
            }
          }
        }
      }

      // ═══════════ CONNECTED PHASE ═══════════

      if (conn > 0.05) {
        for (let e = 0; e < EDGES.length; e++) {
          const [i, j] = EDGES[e];
          // Stagger: spokes first → ring → cross
          let ec: number;
          if (e < 6) ec = conn;
          else if (e < 12) ec = Math.max(0, (conn - 0.1) / 0.9);
          else ec = Math.max(0, (conn - 0.25) / 0.75);

          if (ec > 0.05) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,0,0,${ec * 0.38})`;
            ctx.lineWidth = 0.5 + ec * 1.8;
            ctx.stroke();

            // Data flow dots
            if (ec > 0.25) {
              const t = ((time / (1500 + e * 170)) % 1);
              const fx = nodes[i].x + (nodes[j].x - nodes[i].x) * t;
              const fy = nodes[i].y + (nodes[j].y - nodes[i].y) * t;
              ctx.beginPath();
              ctx.arc(fx, fy, 2 + ec * 1.5, 0, 6.28);
              ctx.fillStyle = `rgba(0,255,136,${ec * 0.9})`;
              ctx.fill();
            }
          }
        }

        // Sub-dot connections
        for (const dot of dots) {
          let mn = 999, cl = nodes[0];
          for (const n of nodes) {
            const dd = d(dot.x, dot.y, n.x, n.y);
            if (dd < mn) { mn = dd; cl = n; }
          }
          if (mn < 140) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(cl.x, cl.y);
            ctx.strokeStyle = `rgba(0,0,0,${conn * 0.06 * (1 - mn / 140)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      // ═══════════ AMBIENT DOTS ═══════════

      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r * (0.5 + conn * 0.5), 0, 6.28);
        ctx.fillStyle = `rgba(0,0,0,${dot.a * (0.3 + chaos * 0.7)})`;
        ctx.fill();
      }

      // ═══════════ CODE SYMBOLS (chaos debris) ═══════════

      for (const s of syms) {
        // More visible in chaos, fade in order
        const symAlpha = s.a * (0.12 + chaos * 0.88);
        if (symAlpha < 0.02) continue;
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.font = `${s.r}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = `rgba(0,0,0,${symAlpha})`;
        ctx.fillText(s.label!, 0, 0);
        ctx.restore();
      }

      // ═══════════ MAIN NODES ═══════════

      // Status-dot pulse alpha (shared)
      const pulse = 0.5 + Math.sin(time / 400) * 0.5;

      for (const n of nodes) {
        const scale = 0.6 + conn * 0.4;

        if (n.center) {
          // ═══ Center: command-center style (circle → rounded square) ═══
          const sz = n.r * 1.35 * scale;
          const beat = conn > 0.5 ? 1 + Math.sin(time / 500) * 0.03 : 1;
          const s = sz * beat;
          // cr morphs from s (full circle) → s*0.22 (rounded square)
          const cr = s - (s - s * 0.22) * conn;

          // Outer blue glow aura
          if (conn > 0.15) {
            const gr = ctx.createRadialGradient(n.x, n.y, s * 0.6, n.x, n.y, s * 2.6);
            gr.addColorStop(0, `rgba(37,99,235,${conn * 0.18})`);
            gr.addColorStop(1, "rgba(37,99,235,0)");
            ctx.beginPath();
            ctx.arc(n.x, n.y, s * 2.6, 0, 6.28);
            ctx.fillStyle = gr;
            ctx.fill();
          }

          // HUD corner brackets (outside card, fade in with connection)
          if (conn > 0.25) {
            const pad = 8;
            const bSize = s * 2 + pad * 2;
            ctx.strokeStyle = `rgba(37,99,235,${(conn - 0.25) * 0.7})`;
            ctx.lineWidth = 1.5;
            corner(ctx, n.x - s - pad, n.y - s - pad, bSize, bSize, 10);
          }

          // Drop shadow + gradient card fill
          ctx.shadowColor = `rgba(0,0,0,${0.25 + conn * 0.35})`;
          ctx.shadowBlur = 26;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 6;
          rrect(ctx, n.x - s, n.y - s, s * 2, s * 2, cr);
          const grd = ctx.createLinearGradient(n.x, n.y - s, n.x, n.y + s);
          grd.addColorStop(0, "#20204a");
          grd.addColorStop(0.5, "#12122a");
          grd.addColorStop(1, "#070714");
          ctx.fillStyle = grd;
          ctx.fill();
          ctx.shadowColor = "transparent";

          // Double border (outer bright, inner subtle)
          rrect(ctx, n.x - s, n.y - s, s * 2, s * 2, cr);
          ctx.strokeStyle = `rgba(37,99,235,${0.2 + conn * 0.65})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          if (conn > 0.3) {
            rrect(ctx, n.x - s + 3, n.y - s + 3, s * 2 - 6, s * 2 - 6, cr - 3);
            ctx.strokeStyle = `rgba(37,99,235,${(conn - 0.3) * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }

          // Top highlight line (glass shine)
          if (conn > 0.2) {
            ctx.beginPath();
            ctx.moveTo(n.x - s + cr + 4, n.y - s + 1.5);
            ctx.lineTo(n.x + s - cr - 4, n.y - s + 1.5);
            ctx.strokeStyle = `rgba(255,255,255,${conn * 0.09})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Pulsing status dot (top-right inside card)
          if (conn > 0.25) {
            const dx = n.x + s - 10, dy = n.y - s + 10;
            // Outer glow
            ctx.beginPath();
            ctx.arc(dx, dy, 5, 0, 6.28);
            ctx.fillStyle = `rgba(0,255,136,${0.2 * pulse * conn})`;
            ctx.fill();
            // Core
            ctx.beginPath();
            ctx.arc(dx, dy, 2.2, 0, 6.28);
            ctx.fillStyle = `rgba(0,255,136,${(0.65 + pulse * 0.35) * conn})`;
            ctx.fill();
          }

          // Labels: </> + ARCHITECT + divider + version
          if (conn > 0.1) {
            const la = Math.min(1, (conn - 0.1) / 0.25);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.font = "bold 26px monospace";
            ctx.fillStyle = `rgba(37,99,235,${la})`;
            ctx.fillText(n.label!, n.x, n.y - 12);

            ctx.font = "bold 8px monospace";
            ctx.fillStyle = `rgba(255,255,255,${la * 0.85})`;
            ctx.fillText(n.sub!, n.x, n.y + 12);

            // Divider line under ARCHITECT
            if (la > 0.5) {
              ctx.beginPath();
              ctx.moveTo(n.x - 20, n.y + 3);
              ctx.lineTo(n.x + 20, n.y + 3);
              ctx.strokeStyle = `rgba(37,99,235,${la * 0.4})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }

            // Version tag
            if (la > 0.6) {
              ctx.font = "7px monospace";
              ctx.fillStyle = `rgba(255,255,255,${la * 0.35})`;
              ctx.fillText("v.2026", n.x, n.y + 24);
            }
          }

        } else {
          // ═══ Outer nodes: circle → pill/card (morph by `conn`) ═══
          const baseR = n.r * (0.8 + conn * 0.2);     // circle radius when chaotic
          const targetW = n.r * 2.55 * scale;           // rectangle half-width
          const targetH = n.r * 1.2 * scale;            // rectangle half-height
          const pw = baseR + (targetW - baseR) * conn;
          const ph = baseR + (targetH - baseR) * conn;
          // cr = ph keeps perfect circle when pw==ph, nice rounding otherwise
          const cr = ph;

          // Drop shadow
          ctx.shadowColor = `rgba(0,0,0,${0.15 + conn * 0.25})`;
          ctx.shadowBlur = 16;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 5;

          // Gradient fill
          rrect(ctx, n.x - pw, n.y - ph, pw * 2, ph * 2, cr);
          const grd = ctx.createLinearGradient(n.x, n.y - ph, n.x, n.y + ph);
          grd.addColorStop(0, "#1d1d38");
          grd.addColorStop(1, "#0b0b1c");
          ctx.fillStyle = grd;
          ctx.fill();
          ctx.shadowColor = "transparent";

          // Border
          rrect(ctx, n.x - pw, n.y - ph, pw * 2, ph * 2, cr);
          ctx.strokeStyle = `rgba(37,99,235,${0.12 + conn * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Top highlight
          if (conn > 0.25) {
            ctx.beginPath();
            ctx.moveTo(n.x - pw + cr + 2, n.y - ph + 1);
            ctx.lineTo(n.x + pw - cr - 2, n.y - ph + 1);
            ctx.strokeStyle = `rgba(255,255,255,${conn * 0.07})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }

          // Bottom blue accent line
          if (conn > 0.3) {
            const ay = n.y + ph - 2;
            const grd2 = ctx.createLinearGradient(n.x - pw, ay, n.x + pw, ay);
            grd2.addColorStop(0, "rgba(37,99,235,0)");
            grd2.addColorStop(0.5, `rgba(37,99,235,${(conn - 0.3) * 0.8})`);
            grd2.addColorStop(1, "rgba(37,99,235,0)");
            ctx.beginPath();
            ctx.moveTo(n.x - pw + 8, ay);
            ctx.lineTo(n.x + pw - 8, ay);
            ctx.strokeStyle = grd2;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Icon (left side)
          if (conn > 0.15 && n.icon) {
            const iconX = n.x - pw + 16;
            const iconAlpha = Math.min(1, (conn - 0.15) / 0.3);
            drawIcon(
              ctx, n.icon, iconX, n.y, 6,
              `rgba(37,99,235,${0.6 + iconAlpha * 0.35})`,
              `rgba(37,99,235,${0.6 + iconAlpha * 0.35})`,
            );
          }

          // Label (offset right to make room for icon)
          if (conn > 0.1) {
            const la = Math.min(1, (conn - 0.1) / 0.25);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = "bold 11px monospace";
            ctx.fillStyle = `rgba(255,255,255,${la * 0.95})`;
            ctx.fillText(n.label!, n.x + 5, n.y);
          }

          // Pulsing status dot (right side)
          if (conn > 0.3) {
            const dx = n.x + pw - 10, dy = n.y;
            ctx.beginPath();
            ctx.arc(dx, dy, 4, 0, 6.28);
            ctx.fillStyle = `rgba(0,255,136,${0.15 * pulse * conn})`;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(dx, dy, 1.8, 0, 6.28);
            ctx.fillStyle = `rgba(0,255,136,${(0.55 + pulse * 0.4) * conn})`;
            ctx.fill();
          }
        }
      }

      // ═══════════ SCAN RING (around center) ═══════════

      if (conn > 0.35) {
        const ro = ((time / 8000) % 1) * Math.PI * 2;
        ctx.save();
        ctx.translate(nodes[0].x, nodes[0].y);
        ctx.rotate(ro);
        ctx.beginPath();
        ctx.arc(0, 0, nodes[0].r * 2.3, 0, 6.28);
        ctx.setLineDash([6, 14]);
        ctx.strokeStyle = `rgba(37,99,235,${(conn - 0.35) * 0.3})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      // Second counter-rotating ring
      if (conn > 0.5) {
        const ro = ((time / -12000) % 1) * Math.PI * 2;
        ctx.save();
        ctx.translate(nodes[0].x, nodes[0].y);
        ctx.rotate(ro);
        ctx.beginPath();
        ctx.arc(0, 0, nodes[0].r * 2.9, 0, 6.28);
        ctx.setLineDash([2, 8]);
        ctx.strokeStyle = `rgba(37,99,235,${(conn - 0.5) * 0.3})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      animId = requestAnimationFrame(frame);
    }

    const onMouse = (e: MouseEvent) => {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };

    init();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    document.addEventListener("mouseleave", onLeave);
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="w-[300px] md:w-[380px] lg:w-[440px] aspect-[11/12]">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
