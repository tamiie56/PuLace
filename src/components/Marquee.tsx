import SectionSparkle from "./SectionSparkle";
import { Flower8 } from "./Motif";

const items = ["Subho Sharodiya", "Subho Pujo 2027", "Free Pujo gift box over $75", "Code PUJO10", "Shashthi Sale", "Durga Puja Collection"];

// Golden festive ticker with a hanging arch edge on top and sparkles drifting through it.
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative z-10" aria-label="Durga Puja announcements">
      <div aria-hidden="true" className="arch-top pointer-events-none absolute inset-x-0 -top-[14px] z-30 h-[30px]" />
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#f3cf75_0%,#e6b345_45%,#c99a2e_100%)] py-4 pt-5 text-[#2b0a0f] shadow-[0_8px_24px_rgba(43,10,15,.35)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,.14)_0_14px,transparent_14px_28px)]" />
        <div className="marquee-track relative">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {row.map((t, idx) => (
                <span key={idx} className="flex items-center font-display text-[15px] font-bold uppercase tracking-[0.14em]">
                  {t}<Flower8 className="mx-7 h-4 w-4 shrink-0" fill="#c1121f" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <SectionSparkle count={34} />
      </div>
    </div>
  );
}
