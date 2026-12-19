// Crescent moon + 8-point star (Rub el Hizb) used across the Eid theme.
export function CrescentMoon({ className = "", id = "moon", gradient = true }: { className?: string; id?: string; gradient?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <mask id={`${id}-m`}>
          <rect width="100" height="100" fill="#000" />
          <circle cx="50" cy="50" r="44" fill="#fff" />
          <circle cx="64" cy="42" r="37" fill="#000" />
        </mask>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4d0" /><stop offset=".5" stopColor="#f3cf75" /><stop offset="1" stopColor="#c99a2e" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={gradient ? `url(#${id}-g)` : "currentColor"} mask={`url(#${id}-m)`} />
    </svg>
  );
}

export function Star8({ className = "", fill = "#e6b345" }: { className?: string; fill?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={fill}>
        <rect x="18" y="18" width="64" height="64" />
        <rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" />
      </g>
      <circle cx="50" cy="50" r="12" fill="#062219" opacity=".25" />
    </svg>
  );
}
