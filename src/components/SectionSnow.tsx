"use client";
import { useEffect, useRef } from "react";

// Snow that falls only inside its parent section (the parent must be position:relative).
// Flakes carry a pale-blue rim so they stay visible on light areas such as the snow drift at the top.
export default function SectionSnow({ count = 90, maxDpr = 2 }: { count?: number; maxDpr?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, box = c?.parentElement;
    if (!c || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d", { alpha: true })!;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    let W = 0, H = 0, raf = 0, last = 0, vis = true;

    const resize = () => {
      const r = box.getBoundingClientRect();
      W = r.width; H = r.height;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
    io.observe(box);

    const spr = document.createElement("canvas"); spr.width = spr.height = 48;
    const s = spr.getContext("2d")!;
    const g = s.createRadialGradient(24, 24, 0, 24, 24, 24);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(255,255,255,.95)");
    g.addColorStop(0.62, "rgba(120,190,215,.45)"); g.addColorStop(1, "rgba(120,190,215,0)");
    s.fillStyle = g; s.fillRect(0, 0, 48, 48);

    const flakes = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(),
      r: 2.5 + Math.random() * 5, v: 22 + Math.random() * 48,
      ph: Math.random() * 6.28, sw: 8 + Math.random() * 22, a: 0.55 + Math.random() * 0.45,
    }));

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || !vis || t - last < 33) return;
      const dt = Math.min((t - last) / 1000, 0.1); last = t;
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += (f.v * dt) / H;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = f.x * W + Math.sin(t / 1400 + f.ph) * f.sw;
        ctx.globalAlpha = f.a;
        ctx.drawImage(spr, x - f.r, f.y * H - f.r, f.r * 2, f.r * 2);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [count, maxDpr]);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden="true" />;
}
