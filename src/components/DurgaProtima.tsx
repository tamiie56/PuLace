// Stylised Maa Durga protima (idol) — dashabhuja (ten arms) with her weapons, golden mukut (crown) and chal (halo),
// standing on her lion with Mahishasura beneath her feet. Pure SVG so it stays crisp at any size.
const SKIN = "#f2c78f", SHADE = "#d9a063", RED = "#c1121f", DEEP = "#8c1426", GOLD = "#f2a922", PALE = "#f6d98a", INK = "#2b0a0f";

// shoulder -> hand (the ten arms fan out like a halo)
const SL: [number, number] = [105, 124], SR: [number, number] = [135, 124];
const LEFT: [number, number][] = [[52, 40], [28, 76], [20, 112], [26, 148], [48, 180]];
const RIGHT: [number, number][] = [[188, 40], [212, 76], [220, 112], [214, 148], [192, 180]];

function Arm({ s, h, side }: { s: [number, number]; h: [number, number]; side: -1 | 1 }) {
  const c: [number, number] = [(s[0] + h[0]) / 2 + side * 6, (s[1] + h[1]) / 2 - 10];
  const d = `M${s[0]},${s[1]} Q${c[0]},${c[1]} ${h[0]},${h[1]}`;
  return (
    <g>
      <path d={d} fill="none" stroke={SHADE} strokeWidth="8" strokeLinecap="round" />
      <path d={d} fill="none" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      <path d={d} fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="1.2 5" strokeLinecap="round" />
      <circle cx={h[0]} cy={h[1]} r="4.6" fill={SKIN} stroke={SHADE} strokeWidth=".8" />
    </g>
  );
}

export default function DurgaProtima({ className = "", id = "dp" }: { className?: string; id?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden="true" overflow="visible">
      <defs>
        <radialGradient id={`${id}-chal`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff4d0" stopOpacity=".95" /><stop offset=".55" stopColor={GOLD} stopOpacity=".55" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-saree`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0343f" /><stop offset="1" stopColor={DEEP} /></linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor={GOLD} /><stop offset="1" stopColor="#a8761a" /></linearGradient>
      </defs>

      {/* chal — the golden halo behind the Goddess */}
      <circle cx="120" cy="112" r="112" fill={`url(#${id}-chal)`} />
      <circle cx="120" cy="112" r="104" fill="none" stroke={PALE} strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
      {Array.from({ length: 28 }, (_, k) => {
        const a = (k * 2 * Math.PI) / 28, r1 = 84, r2 = k % 2 ? 98 : 106;
        return <line key={k} x1={120 + r1 * Math.cos(a)} y1={112 + r1 * Math.sin(a)} x2={120 + r2 * Math.cos(a)} y2={112 + r2 * Math.sin(a)} stroke={PALE} strokeWidth={k % 2 ? 1 : 1.8} strokeLinecap="round" opacity=".8" />;
      })}

      {/* lotus pedestal */}
      <ellipse cx="120" cy="288" rx="108" ry="9" fill={DEEP} stroke={GOLD} strokeWidth="1.2" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${24 + i * 19.2},288 Q${24 + i * 19.2 - 9},274 ${24 + i * 19.2},262 Q${24 + i * 19.2 + 9},274 ${24 + i * 19.2},288 Z`} fill="#f7b3c2" stroke="#c1272d" strokeWidth=".8" />)}

      {/* Mahishasura (left) pierced by the trident */}
      <g>
        <path d="M30,266 Q40,244 70,246 Q100,244 108,262 L104,270 H34 Z" fill="#2f6b3a" stroke="#1d4a26" strokeWidth="1" />
        <circle cx="30" cy="254" r="11" fill="#3b7d46" stroke="#1d4a26" strokeWidth="1" />
        <path d="M24,246 Q10,232 18,218 M36,246 Q48,230 40,216" fill="none" stroke="#f6e7c4" strokeWidth="3" strokeLinecap="round" />
        <circle cx="26" cy="252" r="1.4" fill="#fff" /><circle cx="34" cy="252" r="1.4" fill="#fff" />
        <path d="M24,260 Q30,264 36,260" stroke={DEEP} strokeWidth="1.4" fill="none" />
      </g>

      {/* the lion (right) */}
      <g transform="translate(40 0)">
        <path d="M178,262 Q196,276 214,252 Q206,262 196,256" fill="none" stroke="#c9741a" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="170" cy="246" rx="34" ry="20" fill="#e8962a" stroke="#a8601a" strokeWidth="1" />
        <rect x="146" y="254" width="8" height="18" rx="3" fill="#e8962a" stroke="#a8601a" strokeWidth=".8" /><rect x="176" y="256" width="8" height="16" rx="3" fill="#e8962a" stroke="#a8601a" strokeWidth=".8" />
        <circle cx="146" cy="236" r="19" fill="#b8501a" stroke="#7a3410" strokeWidth="1" />
        {Array.from({ length: 12 }, (_, k) => { const a = (k * 2 * Math.PI) / 12; return <circle key={k} cx={146 + 19 * Math.cos(a)} cy={236 + 19 * Math.sin(a)} r="5" fill="#b8501a" stroke="#7a3410" strokeWidth=".6" />; })}
        <circle cx="146" cy="237" r="13" fill="#f2b04a" stroke="#a8601a" strokeWidth=".8" />
        <circle cx="141" cy="233" r="1.6" fill={INK} /><circle cx="151" cy="233" r="1.6" fill={INK} />
        <path d="M143,239 L146,242 L149,239 Z" fill="#7a3410" /><path d="M141,245 Q146,249 151,245" stroke={DEEP} strokeWidth="1.3" fill="none" />
      </g>

      {/* trident (trishul) driven into Mahishasura */}
      <line x1={LEFT[3][0]} y1={LEFT[3][1] - 22} x2="50" y2="262" stroke={`url(#${id}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
      <path d={`M${LEFT[3][0] - 9},${LEFT[3][1] - 38} V${LEFT[3][1] - 28} Q${LEFT[3][0]},${LEFT[3][1] - 22} ${LEFT[3][0] + 9},${LEFT[3][1] - 28} V${LEFT[3][1] - 38} M${LEFT[3][0]},${LEFT[3][1] - 44} V${LEFT[3][1] - 24}`} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* ten arms */}
      {LEFT.map((h, i) => <Arm key={`l${i}`} s={SL} h={h} side={-1} />)}
      {RIGHT.map((h, i) => <Arm key={`r${i}`} s={SR} h={h} side={1} />)}

      {/* weapons held in the hands */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* sword (khadga) */}
        <path d="M52,40 L66,6 M46,34 L58,44" stroke="#e6edf5" strokeWidth="3" fill="none" /><path d="M46,34 L58,44" stroke={GOLD} strokeWidth="3" />
        {/* chakra (discus) */}
        <g transform="translate(14 74)"><circle r="12" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3" /><circle r="3" fill={GOLD} />{[0, 45, 90, 135].map((r) => <line key={r} x1="-12" x2="12" stroke={GOLD} strokeWidth="1" transform={`rotate(${r})`} />)}</g>
        {/* bow */}
        <path d="M14,92 Q0,112 14,132" fill="none" stroke="#a8601a" strokeWidth="3" /><line x1="14" y1="92" x2="14" y2="132" stroke={PALE} strokeWidth=".8" />
        {/* shield */}
        <path d="M38,182 Q56,176 62,190 Q54,206 42,208 Q34,196 38,182 Z" fill={RED} stroke={GOLD} strokeWidth="1.6" /><circle cx="50" cy="192" r="3" fill={GOLD} />
        {/* axe / arrow */}
        <path d="M188,40 L176,6" stroke="#a8601a" strokeWidth="2.4" fill="none" /><path d="M176,6 L168,14 L182,16 Z" fill="#e6edf5" stroke="#9fb0c4" strokeWidth=".8" />
        {/* shankha (conch) */}
        <path d="M206,72 Q198,60 212,58 Q226,60 224,72 Q222,86 210,84 Q204,80 206,72 Z" fill="#fffaf0" stroke={GOLD} strokeWidth="1.6" /><path d="M210,60 Q216,66 214,76" fill="none" stroke={GOLD} strokeWidth="1" />
        {/* gada (mace) */}
        <line x1="222" y1="108" x2="232" y2="76" stroke="#a8601a" strokeWidth="2.6" /><ellipse cx="236" cy="68" rx="6.5" ry="9" transform="rotate(16 236 68)" fill={`url(#${id}-gold)`} stroke="#8a5f12" strokeWidth=".8" />
        {/* padma (lotus) */}
        <g transform="translate(214 138)">{[-40, 0, 40].map((a) => <path key={a} d="M0,6 Q10,-8 0,-20 Q-10,-8 0,6 Z" transform={`rotate(${a})`} fill="#f7b3c2" stroke="#c1272d" strokeWidth=".8" />)}</g>
        {/* snake (naag) */}
        <path d="M196,184 Q214,172 206,194 Q198,212 214,214" fill="none" stroke="#3f7d3a" strokeWidth="3.4" /><circle cx="214" cy="214" r="2.6" fill="#3f7d3a" />
      </g>

      {/* saree */}
      <path d="M90,168 H150 L164,266 H76 Z" fill={`url(#${id}-saree)`} stroke={GOLD} strokeWidth="1.4" />
      <path d="M96,176 L88,264 M112,172 L108,264 M128,172 L132,264 M144,176 L152,264" stroke={PALE} strokeWidth=".8" opacity=".5" fill="none" />
      <path d="M78,256 H162" stroke={GOLD} strokeWidth="3" /><path d="M77,262 H163" stroke={PALE} strokeWidth="1" strokeDasharray="3 3" />
      <ellipse cx="102" cy="266" rx="10" ry="4" fill={SKIN} /><ellipse cx="140" cy="266" rx="10" ry="4" fill={SKIN} />

      {/* torso + blouse */}
      <path d="M100,112 Q120,104 140,112 L146,170 H94 Z" fill={SKIN} stroke={SHADE} strokeWidth=".8" />
      <path d="M100,118 Q120,108 140,118 L141,142 Q120,150 99,142 Z" fill={RED} stroke={GOLD} strokeWidth="1.2" />
      <path d="M98,150 Q120,158 142,150" fill="none" stroke={GOLD} strokeWidth="2" />
      {/* necklaces */}
      <path d="M104,112 Q120,134 136,112" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.4" /><path d="M106,112 Q120,148 134,112" fill="none" stroke={PALE} strokeWidth="1.2" strokeDasharray="1.5 2.5" />
      <circle cx="120" cy="131" r="3" fill={RED} stroke={GOLD} strokeWidth="1" />

      {/* face */}
      <rect x="114" y="100" width="12" height="14" rx="4" fill={SHADE} />
      <circle cx="120" cy="82" r="31" fill="none" stroke={PALE} strokeWidth="1.4" opacity=".9" />
      <ellipse cx="120" cy="86" rx="17" ry="21" fill={SKIN} stroke={SHADE} strokeWidth=".8" />
      <path d="M103,72 Q120,56 137,72 Q133,64 120,62 Q107,64 103,72 Z" fill={INK} />
      <path d="M105,78 Q112,72 117,77 M123,77 Q128,72 135,78" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M106,83 Q112,79 118,83 Q112,87 106,83 Z M122,83 Q128,79 134,83 Q128,87 122,83 Z" fill="#fff" stroke={INK} strokeWidth=".8" />
      <circle cx="112" cy="83" r="2" fill={INK} /><circle cx="128" cy="83" r="2" fill={INK} />
      <path d="M120,86 L118,94 Q120,96 122,94 Z" fill={SHADE} />
      <path d="M113,100 Q120,106 127,100 Q120,102 113,100 Z" fill={RED} stroke={DEEP} strokeWidth=".8" />
      <ellipse cx="120" cy="71" rx="1.8" ry="3.4" fill={RED} />
      <circle cx="102" cy="92" r="2.6" fill={`url(#${id}-gold)`} /><circle cx="138" cy="92" r="2.6" fill={`url(#${id}-gold)`} />

      {/* golden mukut (crown) */}
      <path d="M100,70 Q98,52 108,46 L112,34 L120,44 L128,34 L132,46 Q142,52 140,70 Q120,60 100,70 Z" fill={`url(#${id}-gold)`} stroke="#8a5f12" strokeWidth="1" />
      <path d="M120,44 Q114,24 120,12 Q126,24 120,44 Z" fill={`url(#${id}-gold)`} stroke="#8a5f12" strokeWidth="1" />
      <circle cx="120" cy="10" r="3.4" fill={RED} stroke="#8a5f12" strokeWidth=".8" />
      <circle cx="120" cy="56" r="3.2" fill={RED} stroke="#fff4d0" strokeWidth=".8" /><circle cx="109" cy="60" r="2.2" fill="#3f7d3a" /><circle cx="131" cy="60" r="2.2" fill="#3f7d3a" />
      {[-1, 1].map((sd) => <path key={sd} d={`M${120 + sd * 22},62 L${120 + sd * 30},50 L${120 + sd * 34},64`} fill="none" stroke="#a8761a" strokeWidth="1.4" />)}
    </svg>
  );
}
