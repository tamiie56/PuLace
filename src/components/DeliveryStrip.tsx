"use client";
import { useEffect, useState } from "react";
import { MAHALAYA_DATE, PUJA_DATE, PUJO_CODE } from "@/lib/puja";

// Slim festive strip: days left until Mahalaya, then until Maha Shashthi (Pujo begins).
export default function DeliveryStrip({ className = "" }: { className?: string }) {
  const [d, setD] = useState<{ days: number; to: string } | null>(null);
  useEffect(() => {
    const now = Date.now();
    const target = now < MAHALAYA_DATE.getTime() ? { t: MAHALAYA_DATE, to: "Mahalaya" } : now < PUJA_DATE.getTime() ? { t: PUJA_DATE, to: "Shashthi" } : null;
    setD(target ? { days: Math.ceil((target.t.getTime() - now) / 864e5), to: target.to } : { days: 0, to: "" });
  }, []);
  return (
    <div className={`relative flex flex-wrap items-center gap-x-5 gap-y-1 overflow-hidden rounded-xl border border-[#f2a922]/60 bg-white/80 px-4 py-2.5 text-[11px] font-semibold ${className}`}>
      <span className="bobble pl-2">🪔</span>
      <span className="font-extrabold uppercase tracking-wider text-red-700">{d ? (d.days > 0 ? `${d.days} day${d.days === 1 ? "" : "s"} to ${d.to}` : "Subho Pujo!") : "Pujo delivery"}</span>
      <span className="text-neutral-700">Order early for Pujo delivery</span>
      <span className="hidden text-neutral-700 sm:inline">🎁 Free Pujo gift box over $75</span>
      <span className="ml-auto rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-lime">Code {PUJO_CODE}</span>
    </div>
  );
}
