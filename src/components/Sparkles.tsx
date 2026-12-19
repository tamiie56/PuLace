"use client";
import { useEffect, useRef } from "react";

// Soft golden sparkles drifting down the whole page. One lightweight canvas instead of dozens of DOM nodes.
export default function Sparkles({ count = 42 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d", { alpha: true })!;
    let W = 0, H = 0, raf = 0, last = 0;
    const resize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    // pre-rendered glowing gold sprite
    const spr = document.createElement("canvas"); spr.width = spr.height = 32;
    const s = spr.getContext("2d")!;
    const g = s.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,236,170,.95)"); g.addColorStop(0.65, "rgba(242,169,34,.35)"); g.addColorStop(1, "rgba(242,169,34,0)");
    s.fillStyle = g; s.fillRect(0, 0, 32, 32);

    const dust = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 2 + Math.random() * 4.5, v: 14 + Math.random() * 30, ph: Math.random() * 6.28, sw: 10 + Math.random() * 20, tw: 0.6 + Math.random() * 1.4,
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
        ctx.globalAlpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t / 700 * f.tw + f.ph));
        ctx.drawImage(spr, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60] h-full w-full" aria-hidden="true" />;
}
