// Christmas light garland: dark-green wire with real bulb sockets, glossy teardrop bulbs and soft glow.
const COLORS = ["#ff3b3b", "#ffc933", "#35e06f", "#3ab4ff", "#ff6bd6"];

const mix = (hex: string, to: number, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (to - v) * amt));
  return `rgb(${ch[0]},${ch[1]},${ch[2]})`;
};

export default function Lights({ className = "pointer-events-none absolute inset-x-0 top-[78px] z-[5] h-[70px] w-full" }: { className?: string }) {
  const swags = [0, 1, 2];
  return (
    <svg className={className} viewBox="0 0 1500 70" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {COLORS.map((c, i) => (
          <radialGradient key={c} id={`bulb-${i}`} cx=".35" cy=".3" r=".85">
            <stop offset="0" stopColor={mix(c, 255, 0.75)} />
            <stop offset=".35" stopColor={c} />
            <stop offset="1" stopColor={mix(c, 0, 0.45)} />
          </radialGradient>
        ))}
        {COLORS.map((c, i) => (
          <radialGradient key={`g${c}`} id={`glow-${i}`}>
            <stop offset="0" stopColor={c} stopOpacity=".55" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      {swags.map((s) => {
        const x0 = s * 500, x1 = x0 + 500;
        const d = `M${x0},4 Q${x0 + 250},64 ${x1},4`;
        return (
          <g key={s}>
            <path d={d} fill="none" stroke="#08150e" strokeWidth="2.4" />
            <path d={d} fill="none" stroke="#2f5b43" strokeWidth=".7" opacity=".7" transform="translate(0,-.6)" />
            {Array.from({ length: 11 }, (_, i) => {
              const t = (i + 0.5) / 11;
              const x = x0 + 500 * t;
              const y = 4 * (1 - t) * (1 - t) + 2 * 64 * t * (1 - t) + 4 * t * t;
              const ci = (i + s * 2) % COLORS.length;
              return (
                <g key={i} transform={`translate(${x},${y})`}>
                  <g className="bulb" style={{ animationDelay: `${(i % 2) * 0.7 + (i % 5) * 0.05}s` }}>
                    <circle cx="0" cy="17" r="20" fill={`url(#glow-${ci})`} />
                    <path d="M-3.3,6 C-9.5,12 -8.5,24 0,28 C8.5,24 9.5,12 3.3,6 Z" fill={`url(#bulb-${ci})`} />
                    <ellipse cx="-3" cy="14" rx="1.5" ry="4.2" fill="#fff" opacity=".6" transform="rotate(12 -3 14)" />
                  </g>
                  <rect x="-3.4" y="-1" width="6.8" height="8" rx="1.2" fill="#1a2b22" />
                  <path d="M-3.4,2 H3.4 M-3.4,4.6 H3.4" stroke="#3d5a4a" strokeWidth=".7" />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
