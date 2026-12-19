"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ArchEdge from "./ArchEdge";
import { CrescentMoon } from "./CrescentMoon";
import { RAMADAN_START, EID_DATE, EID_CODE, diff } from "@/lib/eid";

function Box({ v, l }: { v: number; l: string }) {
  return (
    <div className="glass w-[72px] rounded-xl py-3 text-center sm:w-24 sm:py-4">
      <p key={v} className="tick font-display text-3xl font-bold tabular-nums sm:text-5xl">{String(v).padStart(2, "0")}</p>
      <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/60 sm:text-[10px]">{l}</p>
    </div>
  );
}

function Count({ target, label }: { target: Date; label: string }) {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => {
    setT(diff(target));
    const i = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(i);
  }, [target]);
  return (
    <div className="text-center">
      <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.3em] text-lime">{label}</p>
      <div className="flex justify-center gap-2 sm:gap-3">
        <Box v={t?.d ?? 0} l="Days" /><Box v={t?.h ?? 0} l="Hours" /><Box v={t?.m ?? 0} l="Mins" /><Box v={t?.s ?? 0} l="Secs" />
      </div>
    </div>
  );
}

export default function EidCountdown() {
  const cv = useRef<HTMLCanvasElement>(null);
  // evaluated on the client only (after mount) so server and browser never disagree
  const [stage, setStage] = useState<"before" | "ramadan" | "after">("before");
  useEffect(() => {
    const now = Date.now();
    setStage(now < RAMADAN_START.getTime() ? "before" : now < EID_DATE.getTime() ? "ramadan" : "after");
  }, []);

  // golden fireworks
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    let W = 0, H = 0, raf = 0, visible = true;
    type P = { x: number; y: number; vx: number; vy: number; life: number; col: string };
    let ps: P[] = [];
    const resize = () => { const r = c.getBoundingClientRect(); W = c.width = r.width; H = c.height = r.height; };
    resize(); window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const burst = (x: number, y: number) => {
      const hue = [45, 150, 170, 50, 38][Math.floor(Math.random() * 5)];
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 3.6;
        ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col: `hsl(${hue + Math.random() * 18},100%,65%)` });
      }
    };
    const timer = setInterval(() => visible && burst(W * (0.1 + Math.random() * 0.8), H * (0.1 + Math.random() * 0.5)), 900);
    const loop = () => {
      if (!visible && !ps.length) { raf = window.setTimeout(loop, 400) as unknown as number; return; }
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      ps = ps.filter((p) => p.life > 0.02);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.vx *= 0.985; p.life *= 0.975;
        ctx.globalAlpha = p.life; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (visible || ps.length) raf = requestAnimationFrame(loop); else raf = window.setTimeout(loop, 400) as unknown as number;
    };
    loop();
    return () => { cancelAnimationFrame(raf); clearTimeout(raf); clearInterval(timer); io.disconnect(); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="relative mt-16 overflow-hidden bg-[#050f0b] text-white">
      <div className="starfield" aria-hidden />
      <div className="nightglow opacity-70" aria-hidden />
      <CrescentMoon id="count-moon" className="moon-glow pointer-events-none absolute -right-10 top-10 h-64 w-64 opacity-40 sm:right-16 sm:h-80 sm:w-80" />
      <canvas ref={cv} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <ArchEdge />
      <div className="relative mx-auto max-w-page px-4 pb-20 pt-24 text-center sm:px-6">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-lime">🌙 Ramadan Kareem &amp; Eid Mubarak 2027 🎆</p>
        <h2 className="mt-4 font-display text-5xl font-bold uppercase leading-[1.02] sm:text-7xl">Countdown to <span className="text-gold text-gold-anim">Eid-ul-Fitr</span><br />in fresh kicks.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-white/65">Eid drops, Eidi gift box free over $75. Use code <b className="text-lime">{EID_CODE}</b> before Chand Raat.</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
          {stage === "before" && <Count target={RAMADAN_START} label="🌙 Ramadan begins in" />}
          {stage !== "after" && <Count target={EID_DATE} label="🎆 Eid-ul-Fitr in" />}
          {stage === "after" && (
            <div className="text-center">
              <p className="font-display text-4xl font-bold uppercase text-gold sm:text-6xl">Eid Mubarak!</p>
              <p className="mt-2 font-bn text-lg text-white/80">ঈদ মোবারক — wishing you joy and peace</p>
            </div>
          )}
        </div>
        <p className="mx-auto mt-6 max-w-md text-[11px] text-white/45">Dates are expected and may shift by a day depending on the moon sighting.</p>
        <Link href="/products?tag=new" className="mt-8 inline-block bg-lime px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:brightness-110">Shop Eid Gifts</Link>
      </div>
    </section>
  );
}
