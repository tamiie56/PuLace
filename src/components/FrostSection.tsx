"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Img from "./Img";
import SnowDrift from "./SnowDrift";
import SectionSnow from "./SectionSnow";
import { frostImg } from "@/lib/images";

const tags = ["Insulated High-Tops", "Waterproof Runners", "Fleece-Lined Slides", "Grip-Sole Boots", "Thermal Socks", "Winter Care Kit"];

export default function FrostSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [pct, setPct] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const canvas = cv.current, box = wrap.current;
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, fog: HTMLCanvasElement | null = null, ready = false;

    const img = new window.Image();
    img.src = frostImg;

    // Build a realistic fogged-glass layer: blurred photo + white haze + condensation droplets.
    const buildFog = () => {
      const f = document.createElement("canvas");
      f.width = W * dpr; f.height = H * dpr;
      const c = f.getContext("2d")!;
      c.scale(dpr, dpr);
      if (img.complete && img.naturalWidth) {
        const sc = Math.max(W / img.naturalWidth, H / img.naturalHeight) * 1.12;
        const iw = img.naturalWidth * sc, ih = img.naturalHeight * sc;
        c.filter = "blur(22px) saturate(.7) brightness(1.15)";
        c.drawImage(img, (W - iw) / 2, (H - ih) / 2, iw, ih);
        c.filter = "none";
      }
      c.fillStyle = "rgba(226,243,250,.62)"; c.fillRect(0, 0, W, H);       // haze
      const v = c.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W * 0.75);
      v.addColorStop(0, "rgba(255,255,255,0)"); v.addColorStop(1, "rgba(255,255,255,.6)");
      c.fillStyle = v; c.fillRect(0, 0, W, H);                               // thicker frost at edges
      for (let i = 0; i < 900; i++) {                                         // fine condensation
        const r = Math.random() * 1.6 + 0.4;
        c.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.5})`;
        c.beginPath(); c.arc(Math.random() * W, Math.random() * H, r, 0, 7); c.fill();
      }
      // ice ferns creeping in from every edge
      const fern = (x: number, y: number, a: number, len: number, w: number, d: number) => {
        if (len < 6 || d > 3) return;
        const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
        c.strokeStyle = `rgba(255,255,255,${0.1 + 0.1 * (4 - d)})`; c.lineWidth = w; c.lineCap = "round";
        c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
        for (let t = 0.35; t < 0.95; t += 0.3) {
          const bx = x + (x2 - x) * t, by = y + (y2 - y) * t;
          fern(bx, by, a + 0.9 + Math.random() * 0.12, len * 0.42, w * 0.75, d + 1);
          fern(bx, by, a - 0.9 - Math.random() * 0.12, len * 0.42, w * 0.75, d + 1);
        }
        fern(x2, y2, a + (Math.random() - 0.5) * 0.4, len * 0.5, w * 0.7, d + 1);
      };
      const n = Math.round((W + H) / 42);
      for (let i = 0; i < n; i++) {
        const t = Math.random(), L = 22 + Math.random() * 46;
        fern(t * W, 0, Math.PI / 2 + (Math.random() - 0.5) * 0.5, L, 1.1, 0);
        fern(t * W, H, -Math.PI / 2 + (Math.random() - 0.5) * 0.5, L, 1.1, 0);
        fern(0, t * H, (Math.random() - 0.5) * 0.5, L, 1.1, 0);
        fern(W, t * H, Math.PI + (Math.random() - 0.5) * 0.5, L, 1.1, 0);
      }
      // condensation drops that have run down the glass, leaving clear trails
      for (let i = 0; i < 16; i++) {
        const x = 30 + Math.random() * (W - 60), y0 = 20 + Math.random() * H * 0.55, y1 = y0 + 40 + Math.random() * H * 0.3;
        c.globalCompositeOperation = "destination-out";
        c.strokeStyle = "rgba(0,0,0,.4)"; c.lineWidth = 2 + Math.random() * 1.5; c.lineCap = "round";
        c.beginPath(); c.moveTo(x, y0); c.bezierCurveTo(x + 4, y0 + (y1 - y0) / 3, x - 4, y0 + (2 * (y1 - y0)) / 3, x, y1); c.stroke();
        c.globalCompositeOperation = "source-over";
        const r = 4 + Math.random() * 3;
        const g = c.createRadialGradient(x - r * 0.3, y1 - r * 0.3, 0, x, y1, r * 1.2);
        g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.5, "rgba(190,225,238,.35)"); g.addColorStop(1, "rgba(90,140,160,.55)");
        c.fillStyle = g; c.beginPath(); c.ellipse(x, y1, r * 0.85, r * 1.25, 0, 0, 7); c.fill();
      }
      for (let i = 0; i < 60; i++) {                                          // static beads
        const x = Math.random() * W, y = Math.random() * H, r = 2 + Math.random() * 4;
        const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
        g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.6, "rgba(200,230,240,.3)"); g.addColorStop(1, "rgba(110,160,180,.4)");
        c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
      }
      fog = f;
    };
    const paintFog = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (fog) ctx.drawImage(fog, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const resize = () => {
      const r = box.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildFog(); paintFog();
    };
    resize();
    img.onload = () => { ready = true; resize(); };
    window.addEventListener("resize", resize);

    // tiny separate mask tracks how much is wiped (the fog canvas is cross-origin tainted, so it can't be read back)
    const MW = 48, MH = 36;
    const mask = document.createElement("canvas"); mask.width = MW; mask.height = MH;
    const mc = mask.getContext("2d", { willReadFrequently: true })!;
    // soft round brush
    const stamp = (x: number, y: number) => {
      mc.globalCompositeOperation = "source-over"; mc.fillStyle = "#fff";
      mc.beginPath(); mc.arc((x / W) * MW, (y / H) * MH, Math.max(2, (56 / W) * MW), 0, 7); mc.fill();
      const r = 56;
      const g = ctx.createRadialGradient(x, y, r * 0.55, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.8, "rgba(0,0,0,.9)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };
    let last: [number, number] | null = null;
    const wipeTo = (x: number, y: number) => {
      const [lx, ly] = last ?? [x, y];
      const dist = Math.hypot(x - lx, y - ly), n = Math.max(1, Math.ceil(dist / 8));
      for (let i = 1; i <= n; i++) stamp(lx + ((x - lx) * i) / n, ly + ((y - ly) * i) / n);
      last = [x, y];
    };
    const pos = (e: PointerEvent): [number, number] => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const move = (e: PointerEvent) => wipeTo(...pos(e));
    const down = (e: PointerEvent) => { last = null; wipeTo(...pos(e)); };
    const leave = () => { last = null; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerleave", leave);

    // fog slowly creeps back (≈8s)
    let vis = true;
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
    io.observe(box);
    let lastPct = 0;
    const meter = setInterval(() => {
      if (!vis) return;
      const d = mc.getImageData(0, 0, MW, MH).data; let clear = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 128) clear++;
      mc.globalCompositeOperation = "destination-out"; mc.fillStyle = "rgba(0,0,0,.09)"; mc.fillRect(0, 0, MW, MH); // fog creeps back
      const v = Math.min(100, Math.round((clear / (MW * MH)) * 150));
      if (Math.abs(v - lastPct) >= 3 || (v === 0) !== (lastPct === 0)) { lastPct = v; setPct(v); }
    }, 500);
    const t = setInterval(() => {
      if (!fog || !vis) return;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.03;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(fog, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
    }, 250);

    // little intro wipe so people notice it is interactive
    let k = 0;
    const demo = setInterval(() => {
      if (!ready || k > 60) { if (k > 60) clearInterval(demo); return; }
      const p = k / 60;
      wipeTo(W * (0.15 + 0.7 * p), H * (0.5 + Math.sin(p * 6.28 * 1.5) * 0.22));
      k++;
    }, 16);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerleave", leave);
      clearInterval(t); clearInterval(demo); clearInterval(meter); io.disconnect();
    };
  }, []);

  return (
    <section className="relative mt-16 overflow-hidden bg-[#04121a] pt-6 text-white">
      <div className="aurora" aria-hidden />
      {[["12%", "30%"], ["30%", "70%"], ["55%", "18%"], ["78%", "55%"], ["90%", "25%"]].map(([l, t], i) => (
        <span key={i} className="twinkle" style={{ left: l, top: t, animationDelay: `${i * 0.6}s` }} aria-hidden />
      ))}
      <SnowDrift />
      <SectionSnow />
      <div className="relative mx-auto grid max-w-[1640px] items-center gap-10 px-4 pb-20 pt-20 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-12 lg:px-10">
        <div>
          <h2 className="font-display text-5xl font-bold uppercase leading-[1.02] sm:text-6xl">Wipe the glass.<br /><span className="text-ice">Winter is inside.</span></h2>
          <p className="mt-4 max-w-sm text-sm text-white/65">Rub the fogged glass with your cursor (or finger) to reveal our warmest drops. Stop, and the fog creeps back.</p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {tags.map((t, i) => (
              <li key={t} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-3 text-[12px] font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-[#1de9dc]/50 hover:bg-[#1de9dc]/10">
                <span className="font-display text-lg text-[#1de9dc]/70 transition group-hover:text-[#1de9dc]">0{i + 1}</span>{t}
              </li>
            ))}
          </ul>
          <Link href="/products?tag=new" className="mt-8 inline-block rounded-full border border-lime/60 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-lime transition hover:bg-lime hover:text-ink">Shop winter drops →</Link>
        </div>

        <div className="relative">
          {/* no frame/border: the snow sits on top of the picture, outside it */}
          <div className="relative rounded-b-[22px] shadow-[0_30px_80px_rgba(0,0,0,.6),0_0_90px_rgba(29,233,220,.28)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[32px] z-10 h-[44px] overflow-hidden rounded-t-[20px]" style={{ background: "url(/img/snow-crust.webp) repeat-x 0 0 / auto 44px, linear-gradient(transparent 0 12px, #e4f1f6 12px 33px, transparent 33px)" }} />
            <div ref={wrap} className="relative aspect-[16/10] overflow-hidden rounded-b-[22px]">
              <Img src={frostImg} alt="Winter sneakers behind frosted glass" className="h-full w-full object-cover" />
              <canvas ref={cv} className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] cursor-crosshair touch-none" aria-label="Frosted glass, move pointer to wipe" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.22)_0%,rgba(255,255,255,0)_32%)]" />
              <p className={`pointer-events-none absolute inset-x-0 bottom-4 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-ink/70 drop-shadow-[0_1px_0_rgba(255,255,255,.8)] transition-opacity duration-500 ${pct > 8 ? "opacity-0" : ""}`}>Rub to wipe ❄</p>
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#060b0f]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <span className="text-[#1de9dc]">−4°C</span> outside
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full bg-[#060b0f]/75 px-3 py-1.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-[#1de9dc] to-[#7ff3ea] transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
                <span className="w-9 text-right text-[10px] font-bold tabular-nums text-[#7ff3ea]">{pct}%</span>
              </div>
              <div className={`absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-2xl bg-[#060b0f]/85 p-5 text-center shadow-[0_0_40px_rgba(29,233,220,.35)] ring-1 ring-[#1de9dc]/50 transition-all duration-500 ${pct >= 60 ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"}`}>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7ff3ea]">❄ You cleared the glass</p>
                <p className="mt-1 font-display text-2xl font-bold uppercase">Extra 10% off winter drops</p>
                <button onClick={() => { navigator.clipboard?.writeText("WINTER10"); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="mt-3 rounded-full border border-dashed border-[#1de9dc] px-5 py-1.5 text-xs font-bold tracking-[0.2em] text-[#1de9dc] transition hover:bg-[#1de9dc] hover:text-ink">
                  {copied ? "COPIED ✓" : "WINTER10 · TAP TO COPY"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
