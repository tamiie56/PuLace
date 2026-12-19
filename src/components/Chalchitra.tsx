import { Mandala } from "./Motif";

// "Chalchitra" — the round golden backdrop that frames the Goddess in a Bengali pandal: dotted nakshi arch, lotus petals, sun-ray halo.
const ARCH_OUT = "M24,420 V150 A126,126 0 0 1 276,150 V420";
const ARCH_IN = "M44,420 V150 A106,106 0 0 1 256,150 V420";

export default function Chalchitra({ className = "", id = "cc" }: { className?: string; id?: string }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "300 / 420" }} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 300 420">
        <defs>
          <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd96a" stopOpacity=".34" /><stop offset=".6" stopColor="#e0a22a" stopOpacity=".12" /><stop offset="1" stopColor="#b3202c" stopOpacity=".05" />
          </linearGradient>
        </defs>
        <path d={ARCH_IN} fill={`url(#${id}-f)`} />
        <path d={ARCH_OUT} fill="none" stroke="#f6d98a" strokeWidth="3" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px rgba(246,217,138,.6))" }} />
        <path d={ARCH_IN} fill="none" stroke="#f2a922" strokeOpacity=".85" strokeWidth="1.4" strokeDasharray="1 5" strokeLinecap="round" />
        {/* dotted nakshi border along the round arch */}
        {Array.from({ length: 15 }, (_, k) => {
          const a = Math.PI + (k * Math.PI) / 14;
          return <circle key={k} cx={(150 + 135 * Math.cos(a)).toFixed(1)} cy={(150 + 135 * Math.sin(a)).toFixed(1)} r="2.4" fill="#f6d98a" />;
        })}
        <circle cx="150" cy="12" r="4.5" fill="#ffd96a" />
        {/* lotus-petal row at the base */}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${54 + i * 32},420 Q${54 + i * 32 - 13},396 ${54 + i * 32},374 Q${54 + i * 32 + 13},396 ${54 + i * 32},420 Z`} fill="#f2a922" fillOpacity=".22" stroke="#f6d98a" strokeWidth="1" />
        ))}
        {/* small alpana dots up both sides */}
        {[200, 240, 280, 320].map((y) => (<g key={y}><circle cx="34" cy={y} r="2.2" fill="#f6d98a" /><circle cx="266" cy={y} r="2.2" fill="#f6d98a" /></g>))}
      </svg>
      <Mandala id={`${id}-halo`} className="halo-glow absolute left-1/2 top-[30%] w-[78%] -translate-x-1/2" />
    </div>
  );
}
