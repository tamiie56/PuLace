// Garland of marigold & hibiscus flowers (genda phool mala) strung on a gold thread across the top of a section.
const COLORS = ["#ff7a1a", "#ffc933", "#e03a3e", "#f2a922", "#ff9d2e"];

export default function LanternString({ className = "pointer-events-none absolute inset-x-0 top-[78px] z-[5] h-[70px] w-full" }: { className?: string }) {
  const swags = [0, 1, 2];
  return (
    <svg className={className} viewBox="0 0 1500 70" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {COLORS.map((c, i) => (
          <radialGradient key={`g${c}`} id={`ls-glow-${i}`}>
            <stop offset="0" stopColor={c} stopOpacity=".5" /><stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {swags.map((s) => {
        const x0 = s * 500, x1 = x0 + 500;
        const d = `M${x0},4 Q${x0 + 250},64 ${x1},4`;
        return (
          <g key={s}>
            <path d={d} fill="none" stroke="#d98c12" strokeWidth="2" />
            {Array.from({ length: 9 }, (_, i) => {
              const t = (i + 0.5) / 9;
              const x = x0 + 500 * t;
              const y = 4 * (1 - t) * (1 - t) + 2 * 64 * t * (1 - t) + 4 * t * t;
              const ci = (i + s * 2) % COLORS.length;
              const c = COLORS[ci];
              return (
                <g key={i} transform={`translate(${x},${y + 9})`}>
                  <g className="bulb" style={{ animationDelay: `${(i % 2) * 0.7 + (i % 5) * 0.05}s` }}>
                    <circle cx="0" cy="0" r="18" fill={`url(#ls-glow-${ci})`} />
                    {Array.from({ length: 8 }, (_, k) => {
                      const a = (k * Math.PI) / 4;
                      return <circle key={k} cx={(Math.cos(a) * 6).toFixed(2)} cy={(Math.sin(a) * 6).toFixed(2)} r="4.6" fill={c} stroke="#a8561a" strokeOpacity=".45" strokeWidth=".6" />;
                    })}
                    <circle cx="0" cy="0" r="4.2" fill="#c1121f" opacity=".85" />
                    <circle cx="0" cy="0" r="1.8" fill="#fff4d0" />
                  </g>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
