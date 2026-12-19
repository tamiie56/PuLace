"use client";
import { useEffect, useRef } from "react";
import SectionSnow from "./SectionSnow";

// Live animated layers drawn over a hero photo so a still photo feels like a real moving scene.
export type HeroFxKind = "lights" | "fireworks" | "snow";

function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dt: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, box = c?.parentElement;
    if (!c || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0;
    const resize = () => { const r = box.getBoundingClientRect(); w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(box);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      draw(ctx, w, h, t / 1000, dt);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

const GLOW = ["#ffb347", "#ff5a4d", "#ffd45a", "#5ef5a0", "#8fd3ff"];

// Out-of-focus warm Christmas lights that gently twinkle (bokeh)
function Bokeh() {
  const orbs = useRef(Array.from({ length: 34 }, (_, i) => ({
    x: Math.random(), y: 0.35 + Math.random() * 0.65, r: 8 + Math.random() * 30,
    c: GLOW[i % GLOW.length], sp: 0.5 + Math.random() * 1.2, ph: Math.random() * 6.28, vy: 0.002 + Math.random() * 0.006,
  })));
  const ref = useCanvas((ctx, w, h, t, dt) => {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (const o of orbs.current) {
      o.y -= o.vy * dt; if (o.y < 0.3) o.y = 1.05;
      const a = 0.16 + 0.14 * Math.sin(t * o.sp + o.ph);
      const x = o.x * w + Math.sin(t * 0.3 + o.ph) * 10, y = o.y * h;
      const g = ctx.createRadialGradient(x, y, 0, x, y, o.r);
      g.addColorStop(0, o.c + "ff"); g.addColorStop(0.7, o.c + "88"); g.addColorStop(1, o.c + "00");
      ctx.globalAlpha = a; ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, o.r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

// Rockets that climb and burst over the night sky
function Fireworks() {
  type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string };
  const st = useRef({ rockets: [] as { x: number; y: number; vy: number; ty: number; c: string }[], parts: [] as P[], next: 0 });
  const ref = useCanvas((ctx, w, h, t, dt) => {
    const s = st.current;
    ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    if (t > s.next) {
      s.next = t + 0.7 + Math.random() * 1.1;
      s.rockets.push({ x: w * (0.1 + Math.random() * 0.8), y: h, vy: -h * (0.55 + Math.random() * 0.2), ty: h * (0.12 + Math.random() * 0.3), c: ["#ffd45a", "#ff6bd6", "#5ef5ea", "#ffffff", "#ff7b54"][Math.floor(Math.random() * 5)] });
    }
    s.rockets = s.rockets.filter((r) => {
      r.y += r.vy * dt;
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(r.x, r.y, 1.8, 0, 7); ctx.fill();
      if (r.y <= r.ty) {
        for (let i = 0; i < 90; i++) { const a = (i / 90) * 6.283, v = (60 + Math.random() * 130); s.parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.1 + Math.random() * 0.7, c: r.c }); }
        return false;
      }
      return true;
    });
    s.parts = s.parts.filter((p) => p.life < p.max);
    for (const p of s.parts) {
      p.life += dt; p.vx *= 0.985; p.vy = p.vy * 0.985 + 70 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max); ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default function HeroFx({ kind }: { kind: HeroFxKind }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {kind === "lights" && <Bokeh />}
      {kind === "fireworks" && <Fireworks />}
      <SectionSnow count={kind === "snow" ? 150 : 70} />
    </div>
  );
}
