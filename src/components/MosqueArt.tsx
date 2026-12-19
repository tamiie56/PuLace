// Small mosque illustration used for empty states.
export default function MosqueArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
      <defs>
        <linearGradient id="mq-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13885f" /><stop offset="1" stopColor="#0a4a35" /></linearGradient>
        <linearGradient id="mq-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4d0" /><stop offset="1" stopColor="#c99a2e" /></linearGradient>
      </defs>
      <ellipse cx="75" cy="141" rx="52" ry="5" fill="#07130e" opacity=".12" />
      {/* minarets */}
      <rect x="16" y="62" width="12" height="76" fill="url(#mq-body)" /><rect x="13" y="58" width="18" height="6" fill="#e6b345" />
      <path d="M17 58 Q22 40 22 30 Q22 40 27 58 Z" fill="url(#mq-gold)" /><circle cx="22" cy="27" r="2.4" fill="#e6b345" />
      <rect x="122" y="62" width="12" height="76" fill="url(#mq-body)" /><rect x="119" y="58" width="18" height="6" fill="#e6b345" />
      <path d="M123 58 Q128 40 128 30 Q128 40 133 58 Z" fill="url(#mq-gold)" /><circle cx="128" cy="27" r="2.4" fill="#e6b345" />
      {/* hall + dome */}
      <rect x="34" y="96" width="82" height="42" fill="url(#mq-body)" />
      <path d="M38 96 C38 66 56 56 75 34 C94 56 112 66 112 96 Z" fill="url(#mq-body)" stroke="#e6b345" strokeWidth="1.6" />
      <line x1="75" y1="34" x2="75" y2="20" stroke="#e6b345" strokeWidth="2" />
      <circle cx="75" cy="17" r="4" fill="#e6b345" />
      {/* door + windows */}
      <path d="M66 138 V116 a9 9 0 0 1 18 0 V138 Z" fill="#fff4c4" />
      <path d="M44 124 v-10 a5 5 0 0 1 10 0 v10 Z M96 124 v-10 a5 5 0 0 1 10 0 v10 Z" fill="#f6d98a" />
      {/* small crescent + stars */}
      <path d="M118 12 a10 10 0 1 0 8 15 a8 8 0 1 1 -8 -15 Z" fill="#e6b345" />
      <circle cx="52" cy="14" r="1.8" fill="#e6b345" /><circle cx="96" cy="8" r="1.4" fill="#e6b345" />
    </svg>
  );
}
