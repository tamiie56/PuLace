import type { ReactNode } from "react";

// Alpana-style divider: gold line, lotus, gold line.
export function Alpana({ className = "", color = "#d79a2b" }: { className?: string; color?: string }) {
  return (
    <svg className={className} width="190" height="22" viewBox="0 0 190 22" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round">
        <path d="M2 11 H70" /><path d="M120 11 H188" />
        <path d="M78 11 Q86 3 95 11 Q104 3 112 11 Q104 19 95 11 Q86 19 78 11 Z" fill={color} fillOpacity=".18" />
        <path d="M95 3 Q99 11 95 19 Q91 11 95 3 Z" fill={color} fillOpacity=".5" />
      </g>
      <circle cx="2" cy="11" r="2" fill={color} /><circle cx="188" cy="11" r="2" fill={color} />
    </svg>
  );
}

// Bilingual section heading: Bengali script kicker, serif English title, alpana underline.
export default function SectionTitle({ bn, children, align = "left" }: { bn: string; children: ReactNode; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="font-script text-xl leading-none text-[#b3202c] sm:text-2xl">{bn}</p>
      <h2 className="mt-1 font-display text-3xl font-bold tracking-wide sm:text-[34px]">{children}</h2>
      <Alpana className={`mt-2 ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}
