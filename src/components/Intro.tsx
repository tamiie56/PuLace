"use client";
import { useEffect, useRef, useState } from "react";
import SectionSparkle from "./SectionSparkle";
import DurgaProtima from "./DurgaProtima";
import KashPhool from "./KashPhool";

// Landing-page intro (plays on a full load / reload, not on in-app navigation) — "Sondhya Aarti":
// the screen is dark -> dhunuchi smoke drifts up and a golden spotlight opens -> Maa Durga's protima comes into focus ->
// the diyas on both sides light one by one -> PULACE appears -> the whole scene zooms through into the site.
let played = false;
const PLAY_MS = 5200;   // before the zoom-through
const OPEN_MS = 1100;   // zoom-through / fade

function Diya({ delay }: { delay: number }) {
  return (
    <div className="in2-diya relative" style={{ ["--d" as string]: `${delay}s` }}>
      <span className="in2-diya-glow absolute -inset-5 rounded-full" />
      <svg viewBox="0 0 40 34" className="relative h-auto w-[30px] sm:w-[40px]" aria-hidden="true">
        <defs>
          <linearGradient id={`dy-${delay}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset=".5" stopColor="#d9902a" /><stop offset="1" stopColor="#7a4a10" /></linearGradient>
          <linearGradient id={`df-${delay}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#e8590c" /><stop offset=".55" stopColor="#ffb02e" /><stop offset="1" stopColor="#fff8d8" /></linearGradient>
        </defs>
        <path className="in2-flame flame" d="M20,3 Q27,13 20,20 Q13,13 20,3 Z" fill={`url(#df-${delay})`} style={{ filter: "drop-shadow(0 0 5px #ffd96a)" }} />
        <path d="M3,20 Q20,33 37,20 Q34,30 26,32 H14 Q6,30 3,20 Z" fill={`url(#dy-${delay})`} />
        <ellipse cx="20" cy="20" rx="17" ry="3" fill="#4a1c08" />
      </svg>
    </div>
  );
}

export default function Intro() {
  const [phase, setPhase] = useState<"play" | "open" | "done">(() => (played ? "done" : "play"));
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const finish = () => { played = true; setPhase("done"); };
  const startOpen = () => { clear(); setPhase("open"); timers.current = [setTimeout(finish, OPEN_MS)]; };

  useEffect(() => {
    if (phase !== "play") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    document.documentElement.style.overflow = "hidden";
    document.documentElement.setAttribute("data-intro-lock", "");
    timers.current = [setTimeout(startOpen, PLAY_MS)];
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase === "done") { document.documentElement.style.overflow = ""; document.documentElement.removeAttribute("data-intro-lock"); }
  }, [phase]);

  if (phase === "done") return null;
  const open = phase === "open";
  const letters = "PULACE".split("");

  return (
    <div data-intro={phase} className={`intro in2 fixed inset-0 z-[100] overflow-hidden ${open ? "in2-out pointer-events-none" : ""}`} role="presentation">
      <div className="in2-bg absolute inset-0" />
      <SectionSparkle count={50} maxDpr={1} />

      {/* golden spotlight opens behind the protima */}
      <div className="in2-spot pointer-events-none absolute left-1/2 top-[42%] h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <p className="in2-fade absolute inset-x-0 top-[5%] text-center font-script text-2xl text-[#f6d98a] sm:text-4xl" style={{ animationDelay: ".3s" }}>আশ্বিনের শারদ প্রাতে</p>

      {/* the protima */}
      <div className="absolute inset-x-0 top-[12%] flex justify-center">
        <div className="in2-idol relative" style={{ height: "min(58vh, 560px)", aspectRatio: "240 / 300" }}>
          <DurgaProtima id="intro-durga" className="h-full w-full" />
        </div>
      </div>

      {/* diyas light one after another on both sides */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[26%] flex justify-center">
        <div className="flex w-[min(92vw,900px)] items-end justify-between">
          <div className="flex items-end gap-3 sm:gap-6"><Diya delay={1.9} /><Diya delay={2.2} /><Diya delay={2.5} /></div>
          <div className="flex items-end gap-3 sm:gap-6"><Diya delay={2.5} /><Diya delay={2.2} /><Diya delay={1.9} /></div>
        </div>
      </div>

      {/* dhunuchi smoke */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]">
        {[8, 24, 42, 60, 78, 90].map((l, k) => <span key={k} className="in2-smoke absolute bottom-[-10%] rounded-full" style={{ left: `${l}%`, animationDelay: `${k * 0.55}s`, width: `${150 + (k % 3) * 60}px`, height: `${150 + (k % 3) * 60}px` }} />)}
      </div>

      <KashPhool seed={7} stalks={9} className="pointer-events-none absolute -left-3 bottom-0 h-[11%] max-h-[220px] w-auto opacity-80 sm:h-[26%]" />
      <KashPhool seed={13} stalks={9} className="pointer-events-none absolute -right-3 bottom-0 h-[11%] max-h-[220px] w-auto opacity-80 sm:h-[26%]" />

      {/* wordmark */}
      <div className="absolute inset-x-0 bottom-[7%] z-10 flex flex-col items-center px-4 text-center text-white">
        <h1 className="flex font-display font-bold leading-none" style={{ fontSize: "clamp(2.4rem, 9vw, 6.5rem)" }} aria-label="PuLace">
          {letters.map((l, k) => (
            <span key={k} className="intro-letter inline-block px-[.02em]" style={{ animationDelay: `${3 + k * 0.08}s` }}>{l}</span>
          ))}
        </h1>
        <p className="intro-rise mt-3 font-script text-xl text-[#f6d98a] sm:text-3xl" style={{ animationDelay: "3.8s" }}>শুভ শারদীয়া <span className="font-sans text-xs font-semibold tracking-widest text-white/80 sm:text-sm">· SUBHO PUJO 2027</span></p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 px-6 pb-4 sm:px-10">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15"><div className="in2-bar h-full origin-left rounded-full bg-gradient-to-r from-[#f2a922] to-[#fff4d0]" /></div>
        <button onClick={startOpen} className="pointer-events-auto text-[11px] font-bold uppercase tracking-widest text-white/70 transition hover:text-white">Skip</button>
      </div>
    </div>
  );
}
