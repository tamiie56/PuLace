"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import LanternString from "./LanternString";
import Skyline from "./Skyline";
import Chalchitra from "./Chalchitra";
import KashPhool from "./KashPhool";
import LalPar from "./LalPar";
import { Dhak, Dhunuchi, Joba } from "./PujaIcons";
import { Mandala, Flower8 } from "./Motif";

const ALPANA = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%23fdf3e6' stroke-opacity='.10' stroke-width='1'%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(0 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(45 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(90 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(135 32 32)'/%3E%3Ccircle cx='32' cy='32' r='3.52'/%3E%3Ccircle cx='0' cy='0' r='8.96'/%3E%3Ccircle cx='64' cy='0' r='8.96'/%3E%3Ccircle cx='0' cy='64' r='8.96'/%3E%3Ccircle cx='64' cy='64' r='8.96'/%3E%3C/g%3E%3C/svg%3E\")";

// Sharat-morning palettes: sindoor red, alta, terracotta and a marigold dawn — no black night sky.
const slides = [
  {
    name: "AAGOMONI",
    bg: "linear-gradient(180deg,#5a0f1a 0%,#8c1426 55%,#b3202c 100%)",
    kicker: "আগমনী · Mahalaya Collection",
    bn: "মা আসছেন",
    h: ["Maa Is Coming,", "Comfort for", "Every Pandal."],
    p: "Featherlight, all-day comfort for long pandal-hopping evenings, bhog and adda. Start your Pujo shopping early — code PUJO10 for 10% off.",
    cta: { label: "Shop Pujo Picks", href: "/products?tag=new" },
  },
  {
    name: "SHASHTHI SALE",
    bg: "radial-gradient(60% 40% at 50% 100%, rgba(242,169,34,.30), transparent 70%), linear-gradient(180deg,#4a0e17 0%,#7a1424 50%,#a8512f 100%)",
    kicker: "ষষ্ঠী সেল · Up to 30% off",
    bn: "ঢাকে কাঠি পড়েছে",
    h: ["Dhak Beats.", "Lace Up for", "Pujo Mornings."],
    p: "The dhak is almost here. Grab your Pujo pair before the rush — free Pujo gift box over $75. Code PUJO10 for 10% off.",
    cta: { label: "Shop Shashthi Deals", href: "/products?tag=sale" },
  },
  {
    name: "SUBHO PUJO",
    bg: "radial-gradient(75% 45% at 50% 100%, rgba(255,190,80,.55), transparent 70%), linear-gradient(180deg,#7a1020 0%,#c1272d 55%,#e8782a 100%)",
    kicker: "Durga Puja 2027 · শারদোৎসব",
    bn: "শুভ শারদীয়া",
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
      className="relative isolate overflow-hidden bg-[#5a0f1a] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 -z-10">
        {slides.map((s, idx) => (
          <div key={s.name} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`} style={{ background: s.bg }} />
        ))}
        <div className="sindoor-wash absolute inset-0" aria-hidden />
        <div className="absolute inset-0" style={{ backgroundImage: ALPANA }} aria-hidden />
        <div className="nightglow opacity-40" aria-hidden />

        {/* chalchitra arch framing the golden halo (desktop) / simple halo (mobile) */}
        <Chalchitra id="hero-cc" className="absolute bottom-[9%] right-[7%] hidden h-[66%] lg:block xl:right-[10%]" />
        <Mandala id="hero-halo" className="halo-glow absolute right-[6%] top-[16svh] w-[22vw] sm:right-[7%] sm:top-[15%] sm:w-[min(26vw,240px)] lg:hidden" />
        <Flower8 className="spin-slow absolute right-[40%] top-[24%] hidden w-7 opacity-80 lg:block" />
        <Flower8 className="spin-slow absolute right-[4%] top-[48%] w-4 opacity-70 [animation-direction:reverse] lg:hidden" />

        <Skyline className="absolute bottom-[26px] left-1/2 w-[max(100%,720px)] md:w-[max(100%,1000px)] -translate-x-1/2 opacity-90" />
        {/* dhunuchi, dhak and joba at the foot of the arch (desktop) */}
        <Dhunuchi className="absolute bottom-[34px] right-[33%] z-[3] hidden w-14 lg:block xl:right-[35%]" />
        <Dhak className="absolute bottom-[30px] right-[26%] z-[3] hidden w-32 lg:block xl:right-[28%]" />
        <Joba className="spin-slow absolute right-[5%] top-[34%] z-[3] hidden w-9 lg:block" />
        {/* kash phool in both corners */}
        <KashPhool seed={3} stalks={8} className="pointer-events-none absolute -left-4 bottom-[22px] h-[26vh] max-h-[240px] w-auto opacity-95 sm:left-2" />
        <KashPhool seed={9} stalks={9} className="pointer-events-none absolute -right-4 bottom-[22px] h-[30vh] max-h-[280px] w-auto opacity-95 sm:right-2" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2b0a0f]/60 to-transparent" />
      </div>
      <div className="hero-edge" aria-hidden />
      <LanternString />

      <div className="mx-auto flex min-h-screen min-h-[calc(100svh+30px)] max-w-page flex-col justify-center px-4 pb-[11svh] pt-[17svh] sm:px-6 md:pb-32 md:pt-52">
        <div className="grid">
          {slides.map((s, idx) => (
            <div key={s.name} aria-hidden={idx !== i} className={`col-start-1 row-start-1 flex flex-col items-start justify-between transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <span className="fade-up block w-fit border border-[#fff4d0]/70 bg-lime px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink">{s.kicker}</span>
              <p className="fade-up mt-[3svh] font-script text-[min(11vw,5.4svh)] leading-tight [animation-delay:.1s] sm:mt-5 sm:text-5xl lg:text-6xl"><span className="bn-gold">{s.bn}</span></p>
              <h1 className="fade-up mt-1 max-w-3xl [animation-delay:.2s] font-display text-[min(10.5vw,5.4svh)] font-bold leading-[1.08] sm:text-5xl lg:text-[64px]">
                {s.h[0]}<br />{s.h[1]}<br /><span className="text-gold text-gold-anim">{s.h[2]}</span>
              </h1>
              <p className="fade-up mt-[3svh] max-w-md text-[17px] sm:mt-6 sm:text-[15px] [animation-delay:.35s] leading-relaxed text-white/85">{s.p}</p>
              <div className="fade-up mt-[4svh] flex flex-wrap gap-3 sm:mt-10 [animation-delay:.5s]">
                <Link href={s.cta.href} tabIndex={idx === i ? 0 : -1} className="flex items-center gap-2 border border-[#fff4d0] bg-lime px-7 py-4 text-xs font-bold uppercase tracking-wider text-ink transition hover:brightness-110 sm:py-3.5">{s.cta.label} <ArrowRight width={16} height={16} /></Link>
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

      {/* lal-par saree border closes the hero */}
      <LalPar className="!absolute bottom-0 left-0" />
    </section>
  );
}
