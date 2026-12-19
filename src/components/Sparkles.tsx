"use client";
import { useEffect, useRef } from "react";
import { makeShiuli } from "@/lib/shiuli";

// Shiuli flowers drifting down the whole page. One lightweight canvas instead of dozens of DOM nodes.
export default function Sparkles({ count = 14 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d", { alpha: true })!;
    let W = 0, H = 0, raf = 0, last = 0;
    const resize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const spr = makeShiuli(40);

    const dust = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 5 + Math.random() * 5, v: 16 + Math.random() * 26, ph: Math.random() * 6.28, sw: 14 + Math.random() * 24, tw: 0.3 + Math.random() * 0.6,
    }));

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 33) return;      // ~30fps, paused in background tabs
      if (document.documentElement.hasAttribute("data-intro-lock")) { last = t; return; }  // idle while the intro plays
      const dt = Math.min((t - last) / 1000, 0.1); last = t;
      ctx.clearRect(0, 0, W, H);
      for (const f of dust) {
        f.y += f.v * dt;
        if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
        const x = f.x + Math.sin(t / 1600 + f.ph) * f.sw;
        ctx.globalAlpha = 0.85;
        ctx.save(); ctx.translate(x, f.y); ctx.rotate(t / 1800 * f.tw + f.ph);
        ctx.drawImage(spr, -f.r, -f.r, f.r * 2, f.r * 2); ctx.restore();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60] h-full w-full" aria-hidden="true" />;
}
