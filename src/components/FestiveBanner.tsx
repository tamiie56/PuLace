import Link from "next/link";
import LanternString from "./LanternString";
import { Lantern } from "./Decor";
import LalPar from "./LalPar";

// Dark maroon page header with Pujo lamps and a marigold garland, used on the inner pages.
export default function FestiveBanner({ crumb, kicker, title, subtitle }: { crumb: string; kicker: string; title: string; subtitle?: string }) {
  return (
    <header className="arch-top sparkling relative mb-6 overflow-hidden rounded-2xl border-2 border-[#f2a922] bg-[#5a0f1a] shadow-[0_6px_18px_rgba(43,10,15,.25)] px-6 pb-10 pt-14 text-white sm:px-10">
      <div className="nightglow opacity-50" aria-hidden />
      <LanternString className="pointer-events-none absolute inset-x-0 top-7 z-[2] h-[44px] w-full" />

      <div className="pointer-events-none absolute right-6 top-0 z-[2] hidden gap-4 sm:flex lg:right-14" aria-hidden="true">
        <Lantern id="p1" color="#c1121f" len={30} className="swing" />
        <Lantern id="p2" color="#ffb02e" len={52} className="swing [animation-delay:-1.2s]" />
        <Lantern id="p3" color="#f08a24" len={20} className="swing [animation-delay:-2.1s]" />
      </div>

      <div className="relative z-[2]">
        <p className="text-[11px] uppercase text-white/55"><Link href="/" className="hover:text-lime">Home</Link> / {crumb}</p>
        <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-lime">{kicker}</p>
        <h1 className="mt-1 font-display text-4xl font-bold leading-[1.1] sm:text-6xl"><span className="text-gold text-gold-anim">{title}</span></h1>
        {subtitle && <p className="mt-3 max-w-lg text-sm text-white/70">{subtitle}</p>}
      </div>
      <LalPar thin className="!absolute inset-x-0 bottom-0" />
    </header>
  );
}
