// Durga Puja motifs: the golden "chalchitra" halo (mandala) that frames the Goddess, and an 8-petal alpana flower.
const R = (n: number) => n.toFixed(2);

// Sun-ray halo: 24 alternating rays, a ring, 12 petals and a sindoor "tika" at the centre.
export function Mandala({ className = "", id = "mandala", gradient = true }: { className?: string; id?: string; gradient?: boolean }) {
  const fill = gradient ? `url(#${id}-g)` : "currentColor";
  const rays = Array.from({ length: 24 }, (_, i) => {
    const a = (i * 15 * Math.PI) / 180, da = (3.6 * Math.PI) / 180;
    const r0 = 35, r1 = i % 2 === 0 ? 49 : 43;
    const p = (r: number, ang: number) => `${R(50 + r * Math.sin(ang))},${R(50 - r * Math.cos(ang))}`;
    return `M${p(r0, a - da)} L${p(r1, a)} L${p(r0, a + da)} Z`;
  }).join(" ");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4d0" /><stop offset=".5" stopColor="#f8c862" /><stop offset="1" stopColor="#d98c12" />
        </linearGradient>
      </defs>
      <path d={rays} fill={fill} />
      <circle cx="50" cy="50" r="34" fill="none" stroke={fill} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="31" fill="none" stroke={fill} strokeWidth=".6" strokeDasharray="1.2 1.8" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="50" cy="35" rx="5.2" ry="9.5" transform={`rotate(${i * 30} 50 50)`} fill={fill} fillOpacity=".28" stroke={fill} strokeWidth=".9" />
      ))}
      <circle cx="50" cy="50" r="13" fill={fill} />
      <circle cx="50" cy="50" r="10" fill="none" stroke="#7a1020" strokeOpacity=".35" strokeWidth=".8" />
      <circle cx="50" cy="50" r="4.6" fill="#c1121f" />
    </svg>
  );
}

// 8-petal alpana / marigold flower (replaces the old 8-point star).
export function Flower8({ className = "", fill = "#f2a922" }: { className?: string; fill?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={fill}>
        {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="50" cy="27" rx="11" ry="23" transform={`rotate(${i * 45} 50 50)`} />)}
      </g>
      <circle cx="50" cy="50" r="12" fill="#2b0a0f" opacity=".3" />
      <circle cx="50" cy="50" r="6" fill="#fff4d0" opacity=".85" />
    </svg>
  );
}
