"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ArchEdge from "./ArchEdge";
import { Mandala } from "./Motif";
import KashPhool from "./KashPhool";
import SectionSparkle from "./SectionSparkle";
import { MAHALAYA_DATE, PUJA_DATE, PUJO_CODE, diff } from "@/lib/puja";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const bn = (str: string) => str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

// Ivory "tile" with a gold border and red Bengali numerals, like a painted alpana panel.
function Box({ v, l, b }: { v: number; l: string; b: string }) {
  return (
    <div className="w-[72px] rounded-xl border-2 border-[#f2a922] bg-[#fdf3e6] py-3 text-center shadow-[0_8px_20px_rgba(0,0,0,.35)] sm:w-24 sm:py-4">
      <p key={v} className="tick font-display text-3xl font-bold tabular-nums text-[#b3202c] sm:text-5xl">{bn(String(v).padStart(2, "0"))}</p>
      <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-[#5a0f1a] sm:text-[10px]">{b} · {l}</p>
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
        <Box v={t?.d ?? 0} l="Days" b="দিন" /><Box v={t?.h ?? 0} l="Hrs" b="ঘণ্টা" /><Box v={t?.m ?? 0} l="Min" b="মিনিট" /><Box v={t?.s ?? 0} l="Sec" b="সেকেন্ড" />
      </div>
    </div>
  );
}

export default function PujaCountdown() {
  // evaluated on the client only (after mount) so server and browser never disagree
  const [stage, setStage] = useState<"before" | "mahalaya" | "after">("before");
  useEffect(() => {
    const now = Date.now();
    setStage(now < MAHALAYA_DATE.getTime() ? "before" : now < PUJA_DATE.getTime() ? "mahalaya" : "after");
  }, []);

  return (
    <section className="relative mt-16 overflow-hidden bg-[#5a0f1a] text-white">
      <div className="nightglow opacity-70" aria-hidden />
      <SectionSparkle count={40} />
      <KashPhool seed={21} stalks={9} className="pointer-events-none absolute -left-4 bottom-0 h-[34%] max-h-[240px] w-auto opacity-90" />
      <KashPhool seed={4} stalks={9} className="pointer-events-none absolute -right-4 bottom-0 h-[38%] max-h-[260px] w-auto opacity-90" />
      <Mandala id="count-halo" className="halo-glow pointer-events-none absolute -right-10 top-10 h-64 w-64 opacity-40 sm:right-16 sm:h-80 sm:w-80" />
      <ArchEdge />
      <div className="relative mx-auto max-w-page px-4 pb-20 pt-24 text-center sm:px-6">
        <p className="font-script text-3xl leading-none text-lime sm:text-4xl">মহালয়া থেকে মহাদশমী</p>
        <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#f6d98a]">🪔 Mahalaya &amp; Subho Pujo 2027</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] sm:text-6xl">Countdown to <span className="text-gold text-gold-anim">Durga Puja</span><br />in fresh kicks.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-white/65">Pujo drops, free Pujo gift box over $75. Use code <b className="text-lime">{PUJO_CODE}</b> before Shashthi.</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
          {stage === "before" && <Count target={MAHALAYA_DATE} label="🪔 মহালয়া · Mahalaya in" />}
          {stage !== "after" && <Count target={PUJA_DATE} label="🌺 মহাষষ্ঠী · Maha Shashthi in" />}
          {stage === "after" && (
            <div className="text-center">
              <p className="font-script text-5xl text-gold sm:text-7xl">শুভ শারদীয়া</p>
              <p className="mt-2 font-display text-xl font-bold text-white/90">Subho Pujo! — wishing you joy, peace and shakti</p>
            </div>
          )}
        </div>
        <p className="mx-auto mt-6 max-w-md text-[11px] text-white/45">Dates are expected and may shift by a day depending on the panjika and tithi timings.</p>
        <Link href="/products?tag=new" className="mt-8 inline-block bg-lime px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:brightness-110">Shop Pujo Gifts</Link>
      </div>
    </section>
  );
}
