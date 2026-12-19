import Link from "next/link";
import { Mandala } from "./Motif";

export default function Logo({ light = false, halo = false, compact = false }: { light?: boolean; halo?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label="PuLace Sneakers" className={`relative inline-block leading-none ${light ? "text-white" : "text-ink"}`}>
      {halo && <Mandala id="logo-halo" className="absolute -left-3 -top-3 z-20 h-6 w-6 -rotate-12" />}
      <span className={`block font-display font-bold tracking-[0.04em] ${compact ? "text-[28px] sm:text-[30px]" : "text-[34px] sm:text-[38px]"}`}>PULACE</span>
      <span className={`mt-1 block font-semibold tracking-[0.55em] ${compact ? "text-[7px]" : "text-[8px] sm:text-[9px]"}`}>SNEAKERS</span>
    </Link>
  );
}
