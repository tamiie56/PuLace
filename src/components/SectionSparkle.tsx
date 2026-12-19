"use client";
import { useEffect, useRef } from "react";
import { makeShiuli } from "@/lib/shiuli";

// Shiuli flowers that drift down only inside their parent section (the parent must be position:relative).
export default function SectionSparkle({ count = 90, maxDpr = 2 }: { count?: number; maxDpr?: number }) {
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

    const spr = makeShiuli(48);

    const dust = Array.from({ length: Math.max(6, Math.ceil(count * 0.35)) }, () => ({
      x: Math.random(), y: Math.random(),
      r: 5 + Math.random() * 6, v: 14 + Math.random() * 26,
      ph: Math.random() * 6.28, sw: 8 + Math.random() * 22, tw: 0.3 + Math.random() * 0.6,
    }));

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || !vis || t - last < 33) return;
      const dt = Math.min((t - last) / 1000, 0.1); last = t;
      ctx.clearRect(0, 0, W, H);
      for (const f of dust) {
        f.y += (f.v * dt) / H;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = f.x * W + Math.sin(t / 1600 + f.ph) * f.sw;
        ctx.globalAlpha = 0.8;
        ctx.save(); ctx.translate(x, f.y * H); ctx.rotate(t / 1800 * f.tw + f.ph);
        ctx.drawImage(spr, -f.r, -f.r, f.r * 2, f.r * 2); ctx.restore();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [count, maxDpr]);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden="true" />;
}
