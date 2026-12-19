export default function Snowman({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="130" height="170" viewBox="0 0 130 170" aria-hidden="true">
      <ellipse cx="65" cy="165" rx="42" ry="5" fill="#0a1b30" opacity=".12" />
      <circle cx="65" cy="122" r="38" fill="#fff" stroke="#b9d6e4" strokeWidth="2" />
      <circle cx="65" cy="68" r="28" fill="#fff" stroke="#b9d6e4" strokeWidth="2" />
      <circle cx="65" cy="30" r="20" fill="#fff" stroke="#b9d6e4" strokeWidth="2" />
      {/* hat */}
      <rect x="44" y="14" width="42" height="5" rx="2.5" fill="#111827" /><rect x="51" y="-4" width="28" height="19" rx="3" fill="#111827" /><rect x="51" y="9" width="28" height="4" fill="#dc2626" />
      {/* face */}
      <circle cx="58" cy="28" r="2.2" fill="#111827" /><circle cx="72" cy="28" r="2.2" fill="#111827" />
      <path d="M65 33 L82 37 L65 39 Z" fill="#f97316" />
      <path d="M57 42 Q65 47 73 42" fill="none" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" />
      {/* scarf */}
      <path d="M44 48 Q65 58 86 48 L88 56 Q65 67 42 56 Z" fill="#dc2626" /><path d="M78 56 L84 82 L74 80 L72 58 Z" fill="#b91c1c" />
      {/* buttons + arms */}
      <circle cx="65" cy="82" r="2.6" fill="#111827" /><circle cx="65" cy="96" r="2.6" fill="#111827" /><circle cx="65" cy="110" r="2.6" fill="#111827" />
      <path d="M38 78 L10 62 M16 66 L10 54 M16 66 L6 68" stroke="#7c4a1d" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M92 78 L120 62 M114 66 L120 54 M114 66 L124 68" stroke="#7c4a1d" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
