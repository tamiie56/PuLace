"use client";
import { useState } from "react";
import Link from "next/link";
import ArchEdge from "./ArchEdge";
import SectionSparkle from "./SectionSparkle";
import Skyline from "./Skyline";
import { Mandala, Flower8 } from "./Motif";

const tags = ["Ashtami Whites", "Pandal-Hopping Comfort", "Kids' Pujo Pairs", "Dhunuchi-Dance Runners", "Gift-Boxed Pairs", "Shoe Care Kit"];

// Five Pujo lamps (prodip): tap each one to light it and reveal its Pujo perk.
const lanterns = [
  { color: "#e03a3e", len: 10, perk: "Free Pujo gift box over $75" },
  { color: "#ff9d2e", len: 46, perk: "Free delivery before Pujo" },
  { color: "#f08a24", len: 22, perk: "Gift wrap on us" },
  { color: "#ffb02e", len: 58, perk: "Early access to Pujo drops" },
  { color: "#e11d48", len: 28, perk: "Festive gift card on every order" },
];

function Pradip({ color, len, lit, id }: { color: string; len: number; lit: boolean; id: string }) {
  return (
    <svg className="swing w-14 sm:w-[72px]" viewBox={`0 0 34 ${len + 82}`} aria-hidden="true">
      <defs>
        <radialGradient id={`fl-${id}`} cx=".5" cy=".55" r=".6">
          <stop offset="0" stopColor="#fff4c4" /><stop offset=".45" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity=".75" />
        </radialGradient>
        <radialGradient id={`fg-${id}`}><stop offset="0" stopColor="#ffd96a" stopOpacity=".8" /><stop offset="1" stopColor="#ffd96a" stopOpacity="0" /></radialGradient>
      </defs>
      <line x1="17" y1="0" x2="17" y2={len} stroke="#d98c12" strokeWidth="1.2" />
      <g transform={`translate(0 ${len})`}>
        <circle cx="17" cy="42" r="32" fill={`url(#fg-${id})`} style={{ opacity: lit ? 1 : 0, transition: "opacity .6s" }} />
        <circle cx="17" cy="3" r="3" fill="none" stroke="#f2a922" strokeWidth="1.6" />
        <path d="M17 4 Q17 12 27 18 H7 Q17 12 17 4 Z" fill="#f2a922" />
        <path d="M7 18 Q17 14 27 18 Z" fill="#d98c12" />
        <path d="M8 18 H26 L30 46 Q30 56 24 62 H10 Q4 56 4 46 Z" fill={lit ? `url(#fl-${id})` : "#3a0f16"} stroke="#f2a922" strokeWidth="1.6" style={{ transition: "fill .6s" }} />
        <path d="M17 18 V62 M11 18 Q8 40 10.5 62 M23 18 Q26 40 23.5 62" fill="none" stroke="#f2a922" strokeWidth="1" opacity=".85" />
        {lit && <ellipse className="flame" cx="17" cy="42" rx="3" ry="5.5" fill="#fff8d8" />}
        <path d="M9 62 H25 L22 69 H12 Z" fill="#f2a922" />
        <line x1="17" y1="69" x2="17" y2="76" stroke="#f2a922" strokeWidth="1.4" />
        <circle cx="17" cy="78" r="2.4" fill="#f2a922" />
      </g>
    </svg>
  );
}

// Interactive "light the prodip" scene: tap the lamps to light them and reveal Pujo perks.
// Light all five and the night sky celebrates.
export default function PujaLamps() {
  const [lit, setLit] = useState<boolean[]>(() => lanterns.map(() => false));
  const count = lit.filter(Boolean).length;
  const pct = Math.round((count / lanterns.length) * 100);
  const toggle = (i: number) => setLit((l) => l.map((v, k) => (k === i ? true : v)));

  return (
    <section className="relative mt-16 overflow-hidden bg-[#2b0a0f] pt-6 text-white">
      <div className="nightglow" aria-hidden />
      <div className="starfield" aria-hidden />
      {[["12%", "30%"], ["30%", "70%"], ["55%", "18%"], ["78%", "55%"], ["90%", "25%"]].map(([l, t], i) => (
        <span key={i} className="twinkle" style={{ left: l, top: t, animationDelay: `${i * 0.6}s` }} aria-hidden />
      ))}
      <ArchEdge />
      <SectionSparkle />
      <div className="relative mx-auto grid max-w-[1640px] items-center gap-10 px-4 pb-20 pt-20 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-12 lg:px-10">
        <div>
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.3em] text-lime">✦ Pujo Bonus</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[1.02] sm:text-6xl">Light the Prodip.<br /><span className="text-gold">Unlock your Pujo Bonus.</span></h2>
          <p className="mt-4 max-w-sm text-sm text-white/65">Tap each Pujo lamp to light it and reveal this season’s festive perks — light all five and watch the night sky celebrate.</p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {tags.map((t, i) => (
              <li key={t} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-3 text-[12px] font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-[#f2a922]/50 hover:bg-[#f2a922]/10">
                <span className="font-display text-lg text-[#f2a922]/70 transition group-hover:text-[#f2a922]">0{i + 1}</span>{t}
              </li>
            ))}
          </ul>
          <Link href="/products?tag=new" className="mt-8 inline-block rounded-full border border-lime/60 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-lime transition hover:bg-lime hover:text-ink">Shop Pujo drops →</Link>
        </div>

        <div className="relative">
          <div className="relative rounded-[22px] shadow-[0_30px_80px_rgba(0,0,0,.6),0_0_90px_rgba(242,169,34,.28)] ring-2 ring-[#f2a922]/80">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#041a14_0%,#0b3b2b_60%,#125c40_100%)] sm:aspect-[16/10]">
              <div className="starfield" aria-hidden />
              <Mandala id="fan-halo" className="halo-glow pointer-events-none absolute -right-4 top-[44%] w-[26%] max-w-[170px] opacity-90" />
              <Skyline className="pointer-events-none absolute bottom-0 left-1/2 w-[max(100%,760px)] -translate-x-1/2 opacity-80" />
              {/* faint curved "chala" gateways glowing behind the lamps */}
              <svg className="arch-glow pointer-events-none absolute inset-x-0 top-0 h-full w-full" viewBox="0 0 1000 625" preserveAspectRatio="none" aria-hidden="true">
                {[0, 1, 2].map((k) => {
                  const x = 70 + k * 300, w = 260, m = x + w / 2;
                  return <path key={k} d={`M${x},625 V300 C${x},286 ${x - 14},282 ${x - 28},268 C${x + 40},230 ${m - 30},130 ${m},40 C${m + 30},130 ${x + w - 40},230 ${x + w + 28},268 C${x + w + 14},282 ${x + w},286 ${x + w},300 V625`} fill="rgba(246,217,138,.04)" stroke="#f2a922" strokeOpacity=".35" strokeWidth="2" vectorEffect="non-scaling-stroke" />;
                })}
              </svg>
              {/* little alpana flowers swinging on gold threads between the lamps */}
              {[["20%", 34], ["40%", 70], ["60%", 44], ["80%", 80]].map(([l, h], i) => (
                <div key={i} className="swing pointer-events-none absolute top-0 z-[1] hidden sm:block" style={{ left: l as string, animationDelay: `${-i * 0.9}s` }} aria-hidden="true">
                  <div className="mx-auto w-px bg-[#d98c12]" style={{ height: h as number }} />
                  <Flower8 className="-ml-3 h-7 w-7" fill={i % 2 ? "#ff7a1a" : "#f2a922"} />
                </div>
              ))}
              {/* drifting sky lamps + a shooting star */}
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

              {/* golden string the lamps hang from */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#f2a922] to-transparent" aria-hidden />

              <div className="relative z-[2] grid grid-cols-5 gap-1 px-3 sm:px-8">
                {lanterns.map((l, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <button type="button" onClick={() => toggle(i)} aria-label={`Light lamp ${i + 1}`} aria-pressed={lit[i]} className="origin-top transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a922]">
                      <Pradip id={`f${i}`} color={l.color} len={l.len} lit={lit[i]} />
                    </button>
                    <p className={`mt-2 max-w-[110px] text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-[#f6d98a] [text-shadow:0_1px_6px_#240609] transition-all duration-500 sm:text-[11px] ${lit[i] ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>{l.perk}</p>
                  </div>
                ))}
              </div>

              <div className="absolute inset-x-0 bottom-[22%] z-[3] flex justify-center px-4">
                <p className={`pointer-events-none absolute text-[11px] font-bold uppercase tracking-[0.3em] text-white/80 transition-opacity duration-500 ${count > 0 ? "opacity-0" : "animate-pulse"}`}>Tap a lamp to light it ✦</p>
                {count === lanterns.length && <p className="absolute -top-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#f6d98a]">All lamps lit ✦</p>}
              </div>

              <div className="absolute left-4 top-4 z-[3] hidden items-center gap-2 rounded-full bg-[#1c0508]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:flex">
                <span className="text-[#f2a922]">🪔 Pujo</span> night
              </div>
              <div className="absolute inset-x-3 bottom-3 z-[3] flex items-center gap-3 rounded-full bg-[#1c0508]/80 px-3 py-1.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-[#c1121f] via-[#f2a922] to-[#f6d98a] transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
                <span className="w-16 text-right text-[10px] font-bold tabular-nums text-[#f6d98a]">{count}/{lanterns.length} lit</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
