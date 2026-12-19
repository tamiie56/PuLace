// Ornaments for the header pill: thin inner gold line, diamond finials at both ends and two
// ornate Pujo lamps (prodip) swinging on gold chains below the pill.

// An ornate lamp: dotted gold chain, Bengal temple roof with kalash, glowing arched glass with a
// lattice, gold ribs, a bowl base with a beaded tassel and a flickering flame.
function NavLantern({ id, glass, chain = 0, className = "" }: { id: string; glass: string; chain?: number; className?: string }) {
  const H = 150 + chain;
  return (
    <svg className={className} width="48" height={(48 * H) / 60} viewBox={`0 0 60 ${H}`} aria-hidden="true" overflow="visible">
      <defs>
        <radialGradient id={`${id}-gl`} cx=".5" cy=".55" r=".62">
          <stop offset="0" stopColor="#fffbe0" /><stop offset=".35" stopColor={glass} /><stop offset="1" stopColor={glass} stopOpacity=".7" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}><stop offset="0" stopColor="#ffd96a" stopOpacity=".6" /><stop offset="1" stopColor="#ffd96a" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-au`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#f2a922" /><stop offset="1" stopColor="#a8761a" /></linearGradient>
      </defs>
      {/* chain */}
      <line x1="30" y1="0" x2="30" y2={30 + chain} stroke="#f2a922" strokeWidth="1.8" strokeDasharray="2.4 2" strokeLinecap="round" />
      <g transform={`translate(0 ${chain})`}>
        {/* soft halo */}
        <circle cx="30" cy="82" r="46" fill={`url(#${id}-halo)`} />
        {/* ring + chala roof */}
        <circle cx="30" cy="30" r="4.2" fill="none" stroke={`url(#${id}-au)`} strokeWidth="2" />
        <path d="M30 33 Q29 46 8 53 H52 Q31 46 30 33 Z" fill={`url(#${id}-au)`} stroke="#8a5f12" strokeWidth=".6" />
        <path d="M30 38 Q29 47 17 51 M30 38 Q31 47 43 51" fill="none" stroke="#fff4d0" strokeOpacity=".7" strokeWidth=".8" />
        <rect x="13" y="51" width="34" height="5" rx="1.5" fill={`url(#${id}-au)`} stroke="#8a5f12" strokeWidth=".6" />
        {/* glass body */}
        <path d="M15 56 H45 L49 92 Q49 106 40 112 H20 Q11 106 11 92 Z" fill={`url(#${id}-gl)`} stroke="#f2a922" strokeWidth="1.6" />
        {/* arch window + diamond lattice */}
        <path d="M21 100 V76 Q21 66 30 62 Q39 66 39 76 V100" fill="none" stroke="#fff4d0" strokeOpacity=".75" strokeWidth="1" />
        <path d="M21 80 L39 98 M39 80 L21 98 M21 70 L39 88 M39 70 L21 88" stroke="#fff4d0" strokeOpacity=".35" strokeWidth=".7" />
        <path d="M30 56 V112 M20 56 Q15 84 18 112 M40 56 Q45 84 42 112" fill="none" stroke="#f2a922" strokeWidth="1.1" opacity=".9" />
        {/* flame */}
        <ellipse className="flame" cx="30" cy="86" rx="4" ry="7" fill="#fffbe6" style={{ filter: "drop-shadow(0 0 5px #ffd96a)" }} />
        {/* base + tassel */}
        <path d="M17 112 H43 L39 122 H21 Z" fill={`url(#${id}-au)`} stroke="#8a5f12" strokeWidth=".6" />
        <line x1="30" y1="122" x2="30" y2="130" stroke="#f2a922" strokeWidth="1.4" />
        <circle cx="30" cy="132" r="3" fill={`url(#${id}-au)`} />
        <path d="M30 135 L25 147 M30 135 L30 149 M30 135 L35 147" stroke="#f2a922" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="25" cy="148" r="1.4" fill="#ffd96a" /><circle cx="30" cy="150" r="1.4" fill="#ffd96a" /><circle cx="35" cy="148" r="1.4" fill="#ffd96a" />
      </g>
    </svg>
  );
}

export default function NavCrest() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-[4px] rounded-full border border-[#f2a922]/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[#fff4d0] bg-[#f2a922] shadow-[0_0_10px_rgba(246,217,138,.8)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[#fff4d0] bg-[#f2a922] shadow-[0_0_10px_rgba(246,217,138,.8)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-10 top-full z-10 -mt-px hidden xl:block"><NavLantern id="nv1" glass="#ff9d2e" chain={4} className="swing" /></div>
      <div aria-hidden="true" className="pointer-events-none absolute right-10 top-full z-10 -mt-px hidden xl:block"><NavLantern id="nv2" glass="#e11d48" chain={22} className="swing [animation-delay:-1.4s]" /></div>
    </>
  );
}
