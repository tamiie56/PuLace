"use client";
import { useEffect, useRef, useState } from "react";
import SectionSparkle from "./SectionSparkle";
import Skyline from "./Skyline";
import DurgaProtima from "./DurgaProtima";
import KashPhool from "./KashPhool";
import { Lantern } from "./Decor";

// Landing-page intro (plays on a full load / reload, not on in-app navigation) — "The Pandal Gate":
// a golden Bengal-roof gateway draws itself in the Sharod night -> two Pujo lamps descend and light up -> Maa Durga's protima rises
// inside the gate -> PULACE appears with a golden shine -> the two alpana gate doors swing apart to reveal the hero.
let played = false;
const PLAY_MS = 4300;   // before the gates open
const OPEN_MS = 1150;   // gates slide apart

const BG = "radial-gradient(55% 60% at 50% 38%, rgba(242,169,34,.34), transparent 70%), radial-gradient(45% 40% at 12% 85%, rgba(209,42,63,.34), transparent 70%), radial-gradient(45% 40% at 90% 80%, rgba(209,42,63,.30), transparent 70%), linear-gradient(180deg,#5a0f1a 0%,#8c1426 60%,#4a0e17 100%)";
const LATTICE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%23f6d98a' stroke-opacity='.10' stroke-width='1'%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(0 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(45 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(90 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(135 32 32)'/%3E%3Ccircle cx='32' cy='32' r='3.52'/%3E%3Ccircle cx='0' cy='0' r='8.96'/%3E%3Ccircle cx='64' cy='0' r='8.96'/%3E%3Ccircle cx='0' cy='64' r='8.96'/%3E%3Ccircle cx='64' cy='64' r='8.96'/%3E%3C/g%3E%3C/svg%3E\")";

// round chalchitra gateway outlines (viewBox 0 0 300 420)
const ARCH_OUT = "M24,420 V150 A126,126 0 0 1 276,150 V420";
const ARCH_IN = "M44,420 V150 A106,106 0 0 1 256,150 V420";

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
  const door = (side: "l" | "r"): React.CSSProperties => ({
    backgroundImage: BG,
    backgroundSize: "100vw 100vh",
    backgroundPosition: side === "l" ? "0 0" : "-50vw 0",
    transform: open ? `translate3d(${side === "l" ? "-102%" : "102%"},0,0)` : "translate3d(0,0,0)",
    transition: open ? `transform ${OPEN_MS}ms cubic-bezier(.7,0,.2,1) 150ms` : "none",
    [side === "l" ? "borderRight" : "borderLeft"]: "2px solid rgba(242,169,34,.75)",
    boxShadow: side === "l" ? "inset -12px 0 30px rgba(242,169,34,.18)" : "inset 12px 0 30px rgba(242,169,34,.18)",
  });

  return (
    <div data-intro={phase} className={`intro fixed inset-0 z-[100] ${open ? "pointer-events-none" : ""}`} role="presentation">
      {/* the two gate doors (they ARE the intro background) */}
      <div className="absolute inset-y-0 left-0 w-1/2 will-change-transform" style={door("l")}><div className="absolute inset-0" style={{ backgroundImage: LATTICE }} /></div>
      <div className="absolute inset-y-0 right-0 w-1/2 will-change-transform" style={door("r")}><div className="absolute inset-0" style={{ backgroundImage: LATTICE }} /></div>

      {/* live content fades out as the gates start to move */}
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>
        <SectionSparkle count={70} maxDpr={1} />
        <div className="pointer-events-none absolute bottom-0 left-1/2 w-[max(100%,1000px)] -translate-x-1/2 opacity-60"><div className="intro-rise"><Skyline className="w-full" /></div></div>

        {/* kash phool (Sharod's white reeds) on both sides */}
        <KashPhool seed={7} stalks={9} className="pointer-events-none absolute -left-3 bottom-0 h-[20%] max-h-[260px] sm:h-[30%] w-auto opacity-80" />
        <KashPhool seed={13} stalks={9} className="pointer-events-none absolute -right-3 bottom-0 h-[20%] max-h-[260px] sm:h-[30%] w-auto opacity-80" />
        <p className="intro-rise absolute inset-x-0 top-[3.5%] text-center font-script text-2xl text-[#f6d98a] sm:text-4xl" style={{ animationDelay: ".4s" }}>॥ জয় মা দুর্গা ॥</p>

        {/* the arch */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative" style={{ height: "min(76vh, 600px)", aspectRatio: "300 / 420" }}>
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 300 420" aria-hidden="true">
              <defs>
                <linearGradient id="in-arch-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffd96a" stopOpacity=".38" /><stop offset=".6" stopColor="#f2a922" stopOpacity=".12" /><stop offset="1" stopColor="#f2a922" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="intro-arch-fill" d={ARCH_IN} fill="url(#in-arch-fill)" />
              <path className="intro-draw" d={ARCH_OUT} pathLength={1} fill="none" stroke="#f6d98a" strokeWidth="3" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px rgba(246,217,138,.8))" }} />
              <path className="intro-draw" d={ARCH_IN} pathLength={1} fill="none" stroke="#f2a922" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" style={{ animationDelay: ".25s" }} />
              {/* little gold finial at the apex */}
              <circle className="intro-rise" cx="150" cy="22" r="4" fill="#ffd96a" style={{ animationDelay: "1s", filter: "drop-shadow(0 0 6px #ffd96a)" }} />
            </svg>

            {/* two Pujo lamps descend beside the apex and light up */}
            {[["left-[6%]", ".55s"], ["right-[6%]", ".7s"]].map(([pos, delay]) => (
              <div key={pos} className={`absolute ${pos} top-[5%]`}>
                <div className="intro-drop" style={{ animationDelay: delay }}>
                  <div className="intro-lamp"><Lantern id={`intro-l-${pos.slice(0, 1)}`} color="#e03a3e" len={30} className="swing h-auto w-[34px] sm:w-[44px]" /></div>
                </div>
              </div>
            ))}

            {/* Maa Durga's protima rises inside the gateway */}
            <DurgaProtima id="intro-durga" className="intro-halo absolute bottom-[34%] left-1/2 h-[54%] w-auto -translate-x-1/2" />
          </div>
        </div>

        {/* wordmark */}
        <div className="absolute inset-x-0 bottom-[11%] z-10 flex flex-col items-center px-4 text-center text-white sm:bottom-[13%]">
          <h1 className="flex font-display font-bold leading-none" style={{ fontSize: "clamp(2.6rem, 10.5vw, 7.5rem)" }} aria-label="PuLace">
            {letters.map((l, k) => (
              <span key={k} className="intro-letter inline-block px-[.02em]" style={{ animationDelay: `${1.9 + k * 0.08}s` }}>{l}</span>
            ))}
          </h1>
          <p className="intro-rise mt-2 text-[11px] font-semibold tracking-[0.7em] text-[#f2a922] sm:text-sm" style={{ animationDelay: "2.6s" }}>SNEAKERS</p>
          <p className="intro-rise mt-3 font-script text-2xl text-[#f6d98a] sm:text-4xl" style={{ animationDelay: "3s" }}>শুভ শারদীয়া <span className="font-sans text-xs font-semibold tracking-widest text-white/80 sm:text-sm">· SUBHO PUJO 2027</span></p>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 px-6 pb-5 sm:px-10">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15"><div className="intro-bar h-full origin-left rounded-full bg-gradient-to-r from-[#f2a922] to-[#fff4d0]" /></div>
          <button onClick={startOpen} className="pointer-events-auto text-[11px] font-bold uppercase tracking-widest text-white/70 transition hover:text-white">Skip</button>
        </div>
      </div>

      {/* light flare along the seam as the gates part */}
      {open && <div className="intro-flare pointer-events-none absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 bg-[#fff4d0]" style={{ boxShadow: "0 0 60px 30px rgba(246,217,138,.7)" }} />}
    </div>
  );
}
