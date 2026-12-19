"use client";
import { useState } from "react";
import Link from "next/link";
import ArchEdge from "./ArchEdge";
import SectionSparkle from "./SectionSparkle";
import Skyline from "./Skyline";
import { CrescentMoon } from "./CrescentMoon";

const tags = ["Eid-Day Whites", "Namaz-Ready Slip-ons", "Kids' Eid Pairs", "Tarawih Comfort Runners", "Gift-Boxed Pairs", "Shoe Care Kit"];

// Five fanoos (Eid lanterns): tap each one to light it and reveal its Eid perk.
const lanterns = [
  { color: "#0f9f6e", len: 10, perk: "Free Eidi gift box over $75" },
  { color: "#ff9d2e", len: 46, perk: "Free delivery before Eid" },
  { color: "#14b8a6", len: 22, perk: "Gift wrap on us" },
  { color: "#ffb02e", len: 58, perk: "Early access to Eid drops" },
  { color: "#0f9f6e", len: 28, perk: "Festive gift card on every order" },
];

function Fanoos({ color, len, lit, id }: { color: string; len: number; lit: boolean; id: string }) {
  return (
    <svg className="swing w-14 sm:w-[72px]" viewBox={`0 0 34 ${len + 82}`} aria-hidden="true">
      <defs>
        <radialGradient id={`fl-${id}`} cx=".5" cy=".55" r=".6">
          <stop offset="0" stopColor="#fff4c4" /><stop offset=".45" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity=".75" />
        </radialGradient>
        <radialGradient id={`fg-${id}`}><stop offset="0" stopColor="#ffd96a" stopOpacity=".8" /><stop offset="1" stopColor="#ffd96a" stopOpacity="0" /></radialGradient>
      </defs>
      <line x1="17" y1="0" x2="17" y2={len} stroke="#c99a2e" strokeWidth="1.2" />
      <g transform={`translate(0 ${len})`}>
        <circle cx="17" cy="42" r="32" fill={`url(#fg-${id})`} style={{ opacity: lit ? 1 : 0, transition: "opacity .6s" }} />
        <circle cx="17" cy="3" r="3" fill="none" stroke="#e6b345" strokeWidth="1.6" />
        <path d="M17 6 L25 16 H9 Z" fill="#e6b345" />
        <path d="M8 18 Q17 8 26 18 Z" fill="#c99a2e" />
        <path d="M8 18 H26 L30 46 Q30 56 24 62 H10 Q4 56 4 46 Z" fill={lit ? `url(#fl-${id})` : "#0d2a20"} stroke="#e6b345" strokeWidth="1.6" style={{ transition: "fill .6s" }} />
        <path d="M17 18 V62 M11 18 Q8 40 10.5 62 M23 18 Q26 40 23.5 62" fill="none" stroke="#e6b345" strokeWidth="1" opacity=".85" />
        {lit && <ellipse className="flame" cx="17" cy="42" rx="3" ry="5.5" fill="#fff8d8" />}
        <path d="M9 62 H25 L22 69 H12 Z" fill="#e6b345" />
        <line x1="17" y1="69" x2="17" y2="76" stroke="#e6b345" strokeWidth="1.4" />
        <circle cx="17" cy="78" r="2.4" fill="#e6b345" />
      </g>
    </svg>
  );
}

// Interactive "light the fanoos" scene: tap the lanterns to light them and reveal Eid perks.
// Light all five and the night sky celebrates.
export default function EidiScratch() {
  const [lit, setLit] = useState<boolean[]>(() => lanterns.map(() => false));
  const count = lit.filter(Boolean).length;
  const pct = Math.round((count / lanterns.length) * 100);
  const toggle = (i: number) => setLit((l) => l.map((v, k) => (k === i ? true : v)));

  return (
    <section className="relative mt-16 overflow-hidden bg-[#062219] pt-6 text-white">
      <div className="nightglow" aria-hidden />
      <div className="starfield" aria-hidden />
      {[["12%", "30%"], ["30%", "70%"], ["55%", "18%"], ["78%", "55%"], ["90%", "25%"]].map(([l, t], i) => (
        <span key={i} className="twinkle" style={{ left: l, top: t, animationDelay: `${i * 0.6}s` }} aria-hidden />
      ))}
      <ArchEdge />
      <SectionSparkle />
      <div className="relative mx-auto grid max-w-[1640px] items-center gap-10 px-4 pb-20 pt-20 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-12 lg:px-10">
        <div>
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.3em] text-lime">✦ Eidi Surprise</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[1.02] sm:text-6xl">Light the Fanoos.<br /><span className="text-gold">Unlock your Eidi.</span></h2>
          <p className="mt-4 max-w-sm text-sm text-white/65">Tap each Eid lantern to light it and reveal this season’s festive perks — light all five and watch the night sky celebrate.</p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {tags.map((t, i) => (
              <li key={t} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-3 text-[12px] font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-[#e6b345]/50 hover:bg-[#e6b345]/10">
                <span className="font-display text-lg text-[#e6b345]/70 transition group-hover:text-[#e6b345]">0{i + 1}</span>{t}
              </li>
            ))}
          </ul>
          <Link href="/products?tag=new" className="mt-8 inline-block rounded-full border border-lime/60 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-lime transition hover:bg-lime hover:text-ink">Shop Eid drops →</Link>
        </div>

        <div className="relative">
          <div className="relative rounded-[22px] shadow-[0_30px_80px_rgba(0,0,0,.6),0_0_90px_rgba(230,179,69,.28)] ring-2 ring-[#e6b345]/80">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#041a14_0%,#0b3b2b_60%,#125c40_100%)] sm:aspect-[16/10]">
              <div className="starfield" aria-hidden />
              <CrescentMoon id="fan-moon" className="moon-glow pointer-events-none absolute -right-4 top-[44%] w-[26%] max-w-[170px] opacity-90" />
              <Skyline className="pointer-events-none absolute bottom-0 left-1/2 w-[max(100%,760px)] -translate-x-1/2 opacity-80" />
              {/* faint pointed mihrab arches glowing behind the lanterns */}
              <svg className="arch-glow pointer-events-none absolute inset-x-0 top-0 h-full w-full" viewBox="0 0 1000 625" preserveAspectRatio="none" aria-hidden="true">
                {[0, 1, 2].map((k) => {
                  const x = 70 + k * 300, w = 260;
                  return <path key={k} d={`M${x},625 V300 C${x},170 ${x + w / 2 - 20},110 ${x + w / 2},40 C${x + w / 2 + 20},110 ${x + w},170 ${x + w},300 V625`} fill="rgba(246,217,138,.04)" stroke="#e6b345" strokeOpacity=".35" strokeWidth="2" vectorEffect="non-scaling-stroke" />;
                })}
              </svg>
              {/* little hilal ornaments swinging on gold threads between the lanterns */}
              {[["20%", 34], ["40%", 70], ["60%", 44], ["80%", 80]].map(([l, h], i) => (
                <div key={i} className="swing pointer-events-none absolute top-0 z-[1] hidden sm:block" style={{ left: l as string, animationDelay: `${-i * 0.9}s` }} aria-hidden="true">
                  <div className="mx-auto w-px bg-[#c99a2e]" style={{ height: h as number }} />
                  <CrescentMoon id={`hl${i}`} className="-ml-3 h-7 w-7 rotate-[35deg]" />
                </div>
              ))}
              {/* drifting sky lanterns + a shooting star */}
              {[["12%", "0s", "26px"], ["30%", "3.2s", "-24px"], ["52%", "6s", "30px"], ["68%", "1.6s", "-18px"], ["84%", "8s", "22px"]].map(([l, d, dx], i) => (
                <span key={i} className="sky-lantern" style={{ left: l, animationDelay: d, ["--dx" as string]: dx }} aria-hidden="true" />
              ))}
              <span className="shoot" style={{ right: "6%", top: "10%" }} aria-hidden="true" />
              {count === lanterns.length && (
                <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
                  <span className="ring-burst" style={{ left: "26%", top: "42%" }} />
                  <span className="ring-burst" style={{ left: "72%", top: "36%", animationDelay: ".8s" }} />
                  <span className="ring-burst" style={{ left: "50%", top: "52%", animationDelay: "1.6s" }} />
                </div>
              )}
              <span className="twinkle gold" style={{ left: "8%", top: "62%" }} aria-hidden />
              <span className="twinkle" style={{ left: "46%", top: "74%", animationDelay: ".9s" }} aria-hidden />

              {/* golden string the lanterns hang from */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#e6b345] to-transparent" aria-hidden />

              <div className="relative z-[2] grid grid-cols-5 gap-1 px-3 sm:px-8">
                {lanterns.map((l, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <button type="button" onClick={() => toggle(i)} aria-label={`Light lantern ${i + 1}`} aria-pressed={lit[i]} className="origin-top transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b345]">
                      <Fanoos id={`f${i}`} color={l.color} len={l.len} lit={lit[i]} />
                    </button>
                    <p className={`mt-2 max-w-[110px] text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-[#f6d98a] [text-shadow:0_1px_6px_#041a14] transition-all duration-500 sm:text-[11px] ${lit[i] ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>{l.perk}</p>
                  </div>
                ))}
              </div>

              <div className="absolute inset-x-0 bottom-[22%] z-[3] flex justify-center px-4">
                <p className={`pointer-events-none absolute text-[11px] font-bold uppercase tracking-[0.3em] text-white/80 transition-opacity duration-500 ${count > 0 ? "opacity-0" : "animate-pulse"}`}>Tap a lantern to light it ✦</p>
                {count === lanterns.length && <p className="absolute -top-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#f6d98a]">All lanterns lit ✦</p>}
              </div>

              <div className="absolute left-4 top-4 z-[3] hidden items-center gap-2 rounded-full bg-[#07130e]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:flex">
                <span className="text-[#e6b345]">🌙 Fanoos</span> night
              </div>
              <div className="absolute inset-x-3 bottom-3 z-[3] flex items-center gap-3 rounded-full bg-[#07130e]/80 px-3 py-1.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-[#0f7a55] via-[#e6b345] to-[#f6d98a] transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
                <span className="w-16 text-right text-[10px] font-bold tabular-nums text-[#f6d98a]">{count}/{lanterns.length} lit</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
