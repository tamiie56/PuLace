"use client";
import { useEffect, useRef, useState } from "react";
import { Mandala } from "./Motif";
import { Dhak, Dhunuchi, Shankha, Kalash, Joba, Padma } from "./PujaIcons";
import LalPar from "./LalPar";

// Landing-page intro (plays on a full load / reload, not on in-app navigation) — "Dhaker Bol":
// on a cream, lal-par-bordered stage the Pujo elements pop in one by one (kalash, dhak, shankha, dhunuchi, padma, joba) around a
// slowly spinning chalchitra wheel, joba petals shower down, PULACE drops in letter by letter -> the stage closes like an iris onto the site.
let played = false;
const PLAY_MS = 5200;   // before the iris closes
const OPEN_MS = 1000;   // iris-out

// [left %, top %, width % of the stage, delay s]
const POP: { k: string; l: number; t: number; w: number; d: number }[] = [
  { k: "kalash", l: 50, t: 50, w: 22, d: 1.0 },
  { k: "dhak", l: 17, t: 66, w: 27, d: 1.5 },
  { k: "shankha", l: 84, t: 66, w: 18, d: 1.8 },
  { k: "dhunuchi", l: 26, t: 22, w: 10, d: 2.1 },
  { k: "padma", l: 76, t: 22, w: 15, d: 2.3 },
  { k: "joba", l: 40, t: 90, w: 7, d: 2.5 },
  { k: "joba", l: 60, t: 90, w: 7, d: 2.65 },
];
const ICON: Record<string, React.ReactNode> = {
  kalash: <Kalash className="h-auto w-full" />, dhak: <Dhak className="h-auto w-full" />, shankha: <Shankha className="h-auto w-full" />,
  dhunuchi: <Dhunuchi className="h-auto w-full" />, padma: <Padma className="h-auto w-full" />, joba: <Joba className="h-auto w-full" />,
};
const PETALS = Array.from({ length: 14 }, (_, i) => ({ l: (i * 7.3 + 4) % 96, d: (i * 0.45) % 5, dx: (i % 2 ? 1 : -1) * (20 + (i * 13) % 60), rot: 180 + (i * 47) % 360, s: 14 + (i * 5) % 14 }));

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
    <div data-intro={phase} className={`intro in3-bg fixed inset-0 z-[100] overflow-hidden ${open ? "in3-out pointer-events-none" : ""}`} role="presentation">
      <LalPar className="!absolute left-0 top-0" />
      <LalPar className="!absolute bottom-0 left-0" />

      {/* joba petals shower */}
      <div className="pointer-events-none absolute inset-0">
        {PETALS.map((p, i) => (
          <span key={i} className="in3-petal" style={{ left: `${p.l}%`, ["--d" as string]: `${0.8 + p.d}s`, ["--dx" as string]: `${p.dx}px`, ["--rot" as string]: `${p.rot}deg`, width: p.s, height: p.s }}>
            <Joba className="h-full w-full" />
          </span>
        ))}
      </div>

      <p className="intro-rise absolute inset-x-0 top-[7%] text-center font-script text-3xl text-[#b3202c] sm:text-5xl" style={{ animationDelay: ".3s" }}>ঢাকের তালে শারদোৎসব</p>

      {/* the stage */}
      <div className="absolute inset-x-0 top-[16%] flex justify-center">
        <div className="relative" style={{ height: "min(46vh, 420px, 62vw)", aspectRatio: "1.5 / 1" }}>
          <div className="absolute left-1/2 top-[50%] aspect-square h-[104%] -translate-x-1/2 -translate-y-1/2 opacity-80"><div className="in3-wheel h-full w-full"><Mandala id="intro-wheel" className="h-full w-full" /></div></div>
          {POP.map((p, i) => (
            <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%` }}>
              <div className={`in3-pop ${p.k === "dhak" ? "in3-dhak" : ""}`} style={{ ["--d" as string]: `${p.d}s` }}>{ICON[p.k]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* wordmark */}
      <div className="absolute inset-x-0 bottom-[9%] z-10 flex flex-col items-center px-4 text-center">
        <h1 className="flex font-display font-bold leading-none text-[#4a0e17]" style={{ fontSize: "clamp(2.6rem, 10vw, 7rem)" }} aria-label="PuLace">
          {letters.map((l, k) => (
            <span key={k} className="intro-letter inline-block px-[.02em]" style={{ animationDelay: `${3 + k * 0.08}s` }}>{l}</span>
          ))}
        </h1>
        <p className="intro-rise mt-3 font-script text-xl text-[#b3202c] sm:text-3xl" style={{ animationDelay: "3.8s" }}>শুভ শারদীয়া <span className="font-sans text-xs font-semibold tracking-widest text-[#4a0e17]/70 sm:text-sm">· SUBHO PUJO 2027</span></p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 px-6 pb-8 sm:px-10">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#4a0e17]/15"><div className="in3-bar h-full origin-left rounded-full bg-gradient-to-r from-[#c1121f] to-[#f2a922]" /></div>
        <button onClick={startOpen} className="pointer-events-auto text-[11px] font-bold uppercase tracking-widest text-[#4a0e17]/70 transition hover:text-[#4a0e17]">Skip</button>
      </div>
    </div>
  );
}
