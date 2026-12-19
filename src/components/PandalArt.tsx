// Small pandal illustration used for empty states (cart, wishlist, no search results).
export default function PandalArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
      <defs>
        <linearGradient id="pd-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d1263a" /><stop offset="1" stopColor="#7a1020" /></linearGradient>
        <linearGradient id="pd-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4d0" /><stop offset="1" stopColor="#d98c12" /></linearGradient>
      </defs>
      <ellipse cx="75" cy="141" rx="52" ry="5" fill="#1c0508" opacity=".12" />
      {/* flag poles */}
      <rect x="18" y="52" width="3" height="86" fill="#7a4d2a" /><path d="M21 54 L38 60 L21 67 Z" fill="#e03a3e" /><circle cx="19.5" cy="50" r="2.6" fill="#f2a922" />
      <rect x="129" y="52" width="3" height="86" fill="#7a4d2a" /><path d="M132 54 L149 60 L132 67 Z" fill="#f2a922" /><circle cx="130.5" cy="50" r="2.6" fill="#f2a922" />
      {/* hall */}
      <rect x="34" y="94" width="82" height="44" fill="url(#pd-body)" />
      <rect x="34" y="94" width="82" height="5" fill="#f2a922" />
      {/* curved chala roof */}
      <path d="M26 96 Q50 90 75 52 Q100 90 124 96 Z" fill="url(#pd-body)" stroke="#f2a922" strokeWidth="1.6" />
      <path d="M75 52 Q60 84 40 94 M75 52 Q90 84 110 94" fill="none" stroke="#fff4d0" strokeOpacity=".5" strokeWidth=".8" />
      {/* shikhara + kalash */}
      <rect x="66" y="40" width="18" height="14" fill="url(#pd-body)" stroke="#f2a922" strokeWidth="1" />
      <rect x="69" y="30" width="12" height="11" fill="url(#pd-body)" stroke="#f2a922" strokeWidth="1" />
      <line x1="75" y1="30" x2="75" y2="18" stroke="#f2a922" strokeWidth="2" />
      <ellipse cx="75" cy="15" rx="3.6" ry="4.6" fill="url(#pd-gold)" />
      {/* door + windows */}
      <path d="M66 138 V116 a9 9 0 0 1 18 0 V138 Z" fill="#fff4c4" />
      <path d="M44 126 v-10 a5 5 0 0 1 10 0 v10 Z M96 126 v-10 a5 5 0 0 1 10 0 v10 Z" fill="#f6d98a" />
      {/* marigold garland across the front */}
      <path d="M36 100 Q75 118 114 100" fill="none" stroke="#d98c12" strokeWidth="1.2" />
      {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((t, i) => {
        const x = 36 + 78 * t, y = 100 + 2 * 18 * t * (1 - t);
        return <circle key={i} cx={x} cy={y + 2} r="3.4" fill={i % 2 ? "#f2a922" : "#ff7a1a"} />;
      })}
    </svg>
  );
}
