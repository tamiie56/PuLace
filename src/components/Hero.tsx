"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import LanternString from "./LanternString";
import Skyline from "./Skyline";
import { Mandala, Flower8 } from "./Motif";

const GLOW = "radial-gradient(38% 34% at 80% 28%, rgba(246,217,138,.30), transparent 70%)";
const slides = [
  {
    name: "AAGOMONI",
    bg: `${GLOW}, linear-gradient(180deg,#0d0204 0%,#2b0a0f 55%,#5c1018 100%)`,
    kicker: "Mahalaya · Aagomoni Collection",
    h: ["Maa Is Coming,", "Comfort for", "Every Pandal."],
    p: "Featherlight, all-day comfort for long pandal-hopping evenings, bhog and adda. Start your Pujo shopping early — code PUJO10 for 10% off.",
    cta: { label: "Shop Pujo Picks", href: "/products?tag=new" },
  },
  {
    name: "SHASHTHI SALE",
    bg: `${GLOW}, radial-gradient(60% 40% at 50% 100%, rgba(242,169,34,.30), transparent 70%), linear-gradient(180deg,#14061a 0%,#3d0f2e 55%,#7e1d3a 100%)`,
    kicker: "Shashthi Sale · Up to 30% off",
    h: ["Dhak Beats.", "Lace Up for", "Pujo Mornings."],
    p: "The dhak is almost here. Grab your Pujo pair before the rush — free Pujo gift box over $75. Code PUJO10 for 10% off.",
    cta: { label: "Shop Shashthi Deals", href: "/products?tag=sale" },
  },
  {
    name: "SUBHO PUJO",
    bg: `${GLOW}, radial-gradient(75% 45% at 50% 100%, rgba(242,169,34,.55), transparent 70%), linear-gradient(180deg,#2d0709 0%,#8e1526 55%,#d1432f 100%)`,
    kicker: "Durga Puja 2027 · শুভ শারদীয়া",
    h: ["Subho Pujo.", "Celebrate in", "Fresh Kicks."],
    p: "Gift-ready sneakers for the whole family, wrapped free in a Pujo gift box over $75. Code PUJO10 for 10% off.",
    cta: { label: "Shop Pujo Gifts", href: "/products?tag=new" },
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="relative isolate overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 -z-10">
        {slides.map((s, idx) => (
          <div key={s.name} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`} style={{ background: s.bg }} />
        ))}
        <div className="starfield" aria-hidden />
        <div className="nightglow opacity-60" aria-hidden />

        {/* golden chalchitra halo + alpana flowers */}
        <Mandala id="hero-halo" className="halo-glow absolute right-[6%] top-[16svh] w-[19vw] sm:right-[7%] sm:top-[15%] sm:w-[min(30vw,300px)]" />
        <Flower8 className="spin-slow absolute right-[29%] top-[24%] hidden w-7 opacity-90 sm:block" />
        <Flower8 className="spin-slow absolute right-[4%] top-[48%] w-4 opacity-70 [animation-direction:reverse]" />

        <Skyline className="absolute bottom-0 left-1/2 w-[max(100%,720px)] md:w-[max(100%,1000px)] -translate-x-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1a0508]/70 to-transparent" />
      </div>
      <div className="hero-edge" aria-hidden />
      <LanternString />
      {[["8%", "38%"], ["22%", "20%"], ["46%", "30%"], ["62%", "14%"], ["84%", "52%"], ["93%", "22%"]].map(([l, t], k) => (
        <span key={k} className="twinkle" style={{ left: l, top: t, animationDelay: `${k * 0.5}s` }} aria-hidden />
      ))}

      <div className="mx-auto flex min-h-screen min-h-[calc(100svh+30px)] max-w-page flex-col justify-center px-4 pb-[9svh] pt-[17svh] sm:px-6 md:pb-28 md:pt-52">
        <div className="grid">
          {slides.map((s, idx) => (
            <div key={s.name} aria-hidden={idx !== i} className={`col-start-1 row-start-1 flex flex-col items-start justify-between transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <span className="fade-up block w-fit bg-lime px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink">{s.kicker}</span>
              <h1 className="fade-up mt-[4svh] max-w-3xl [animation-delay:.15s] font-display text-[min(15vw,7.4svh)] font-bold uppercase leading-[0.98] sm:mt-6 sm:text-7xl lg:text-[92px]">
                {s.h[0]}<br />{s.h[1]}<br /><span className="text-gold text-gold-anim">{s.h[2]}</span>
              </h1>
              <p className="fade-up mt-[4svh] max-w-md text-[17px] sm:mt-6 sm:text-[15px] [animation-delay:.35s] leading-relaxed text-white/80">{s.p}</p>
              <div className="fade-up mt-[4svh] flex flex-wrap gap-3 sm:mt-10 [animation-delay:.5s]">
                <Link href={s.cta.href} tabIndex={idx === i ? 0 : -1} className="flex items-center gap-2 bg-lime px-7 py-4 text-xs font-bold uppercase tracking-wider text-ink transition hover:brightness-110 sm:py-3.5">{s.cta.label} <ArrowRight width={16} height={16} /></Link>
                <Link href="/products" tabIndex={idx === i ? 0 : -1} className="glass px-7 py-4 text-xs sm:py-3.5 font-bold uppercase tracking-wider transition hover:bg-white hover:text-ink">Explore Collection</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[6svh] flex items-center gap-2 sm:mt-14" role="tablist" aria-label="Hero slides">
          {slides.map((s, idx) => (
            <button key={s.name} aria-label={`Slide ${idx + 1}`} onClick={() => setI(idx)} className={`h-1 rounded-full transition-all ${idx === i ? "w-10 bg-lime" : "w-5 bg-white/40"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
