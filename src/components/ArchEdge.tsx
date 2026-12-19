// Scalloped (nakshi border style) edge hanging from the top of a dark section.
export default function ArchEdge({ fill = "#fdf3e6" }: { fill?: string }) {
  const n = 24, w = 1440 / n;
  let d = "M0,0 H1440 V16";
  for (let i = n - 1; i >= 0; i--) {
    const x0 = i * w, x1 = x0 + w, m = x0 + w / 2;
    d += ` C${x1},32 ${m + w * 0.2},38 ${m},48 C${m - w * 0.2},38 ${x0},32 ${x0},16`;
  }
  d += " Z";
  return (
    <svg className="pointer-events-none absolute left-0 top-0 z-10 h-[46px] w-full" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill={fill} />
      <path d={d.replace("M0,0 H1440 V16", "M1440,16")} fill="none" stroke="#f2a922" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
