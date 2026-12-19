// Santa's sleigh in flight (moving right): two reindeer lead, the sleigh follows behind.
const Reindeer = ({ lead = false, phase = 0 }: { lead?: boolean; phase?: number }) => {
  const Leg = ({ x, y, from, to, delay }: { x: number; y: number; from: number; to: number; delay: number }) => (
    <g transform={`translate(${x},${y})`}>
      <animateTransform attributeName="transform" type="rotate" values={`${from} 0 0;${to} 0 0;${from} 0 0`} dur=".6s" begin={`${delay}s`} repeatCount="indefinite" additive="sum" />
      <path d="M0,0 L3,11 L0,22" fill="none" stroke="#4e2f19" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="0" cy="23" r="2.4" fill="#1d120a" />
    </g>
  );
  return (
    <g>
      <animateTransform attributeName="transform" type="translate" values={`0 0;0 -3;0 0`} dur=".6s" begin={`${phase}s`} repeatCount="indefinite" additive="sum" />
      {/* back legs, then body, then front legs for depth */}
      <Leg x={13} y={33} from={-28} to={22} delay={0} />
      <Leg x={44} y={34} from={26} to={-24} delay={0} />
      <path d="M6,24 C6,14 20,10 34,12 C46,13 53,18 53,26 C53,36 40,41 28,41 C14,41 6,35 6,24 Z" fill="url(#deer-body)" />
      <path d="M14,34 C22,39 38,39 46,33 C40,42 20,42 14,34 Z" fill="#d8b48a" opacity=".85" />
      <ellipse cx="6" cy="20" rx="3.2" ry="4.5" fill="#fff" transform="rotate(-25 6 20)" />
      <Leg x={19} y={35} from={26} to={-26} delay={0.3} />
      <Leg x={50} y={33} from={-22} to={28} delay={0.3} />
      {/* neck + head */}
      <path d="M44,17 C50,10 54,4 58,0 L67,6 C63,13 59,23 53,31 Z" fill="url(#deer-body)" />
      <ellipse cx="65" cy="4.5" rx="8" ry="5.4" fill="#7a4d2a" transform="rotate(22 65 4.5)" />
      <ellipse cx="72" cy="9" rx="5.2" ry="4" fill="#e6c9a2" transform="rotate(22 72 9)" />
      <circle cx="76" cy="10.5" r="2.5" fill={lead ? "#ff3b2f" : "#2a1a10"} />
      {lead && <circle cx="76" cy="10.5" r="7" fill="url(#nose-glow)" />}
      <circle cx="67" cy="3" r="1.1" fill="#120a05" />
      <path d="M58,-1 C54,-6 52,-5 53,0 C54,3 57,2 58,-1 Z" fill="#6a3f20" />
      {/* antlers */}
      <path d="M62,-1 C60,-10 56,-14 52,-21 M58,-10 C54,-10 51,-12 48,-13 M57,-15 C58,-20 60,-24 59,-28 M54,-18 C50,-18 47,-19 45,-22" fill="none" stroke="#dcc08f" strokeWidth="2" strokeLinecap="round" />
      {/* harness + bells */}
      <path d="M50,29 C36,34 20,34 8,29" fill="none" stroke="#c2261f" strokeWidth="2.6" />
      <path d="M52,20 C55,24 57,28 55,32" fill="none" stroke="#c2261f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="55" cy="32" r="2.6" fill="#ffd45a" stroke="#b9892a" strokeWidth=".6" />
      <circle cx="30" cy="33" r="1.6" fill="#ffd45a" />
    </g>
  );
};

export default function Sleigh() {
  return (
    <svg className="sleigh" viewBox="0 0 360 130" aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="deer-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6338" /><stop offset="1" stopColor="#5b371d" />
        </linearGradient>
        <linearGradient id="sl-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ee4338" /><stop offset="1" stopColor="#9a1a15" />
        </linearGradient>
        <linearGradient id="sl-sack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a56a3a" /><stop offset="1" stopColor="#6b4021" />
        </linearGradient>
        <radialGradient id="nose-glow"><stop offset="0" stopColor="#ff3b2f" stopOpacity=".75" /><stop offset="1" stopColor="#ff3b2f" stopOpacity="0" /></radialGradient>
        <radialGradient id="spark"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
      </defs>

      {/* magic sparkle trail behind the sleigh */}
      {[[-4, 40, 0], [-22, 62, 0.4], [-40, 52, 0.8], [-58, 74, 0.2], [-76, 46, 0.6], [-94, 66, 1]].map(([x, y, d], i) => (
        <circle key={i} cx={x + 14} cy={y + 18} r={3 + (i % 3)} fill="url(#spark)">
          <animate attributeName="opacity" values="0;1;0" dur="1.4s" begin={`${d}s`} repeatCount="indefinite" />
        </circle>
      ))}

      {/* lead reindeer, then second reindeer */}
      <g transform="translate(246,34) scale(.92)"><Reindeer lead phase={0.15} /></g>
      <g transform="translate(176,42) scale(.92)"><Reindeer phase={0} /></g>

      {/* traces: sleigh -> reindeer -> reindeer */}
      <path d="M150,66 C160,62 172,66 184,66 M222,66 C232,62 244,66 252,66" fill="none" stroke="#e8c35a" strokeWidth="1.4" />

      {/* sleigh, behind the reindeer */}
      <g transform="translate(0,48)">
        {/* sack of gifts */}
        <path d="M14,26 C6,8 14,-8 30,-6 C44,-4 48,12 44,26 Z" fill="url(#sl-sack)" />
        <path d="M24,-6 C28,-10 34,-10 38,-6" fill="none" stroke="#ffd45a" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="16" y="-14" width="11" height="9" rx="1" fill="#3bb26a" /><path d="M21.5,-14 V-5 M16,-9.5 H27" stroke="#ffe08a" strokeWidth="1.4" />
        <rect x="28" y="-17" width="10" height="11" rx="1" fill="#3a8bff" /><path d="M33,-17 V-6 M28,-11.5 H38" stroke="#fff" strokeWidth="1.4" />
        {/* hull */}
        <path d="M8,26 C6,14 10,8 20,8 L36,26 Z" fill="#8e1812" />
        <path d="M8,26 L112,26 C128,26 140,20 146,8 C150,18 146,36 130,43 L22,43 C12,43 8,36 8,26 Z" fill="url(#sl-red)" />
        <path d="M12,32 L128,32 C136,32 142,28 146,22" fill="none" stroke="#ffd45a" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M146,8 C152,-1 144,-6 139,0" fill="none" stroke="#ffd45a" strokeWidth="3" strokeLinecap="round" />
        {/* runners */}
        <path d="M30,43 V57 M110,43 V57" stroke="#f2c35a" strokeWidth="3" strokeLinecap="round" />
        <path d="M2,58 L134,58 C148,58 154,48 149,40 C146,34 140,36 143,40" fill="none" stroke="#f2c35a" strokeWidth="3.6" strokeLinecap="round" />
        {/* Santa */}
        <path d="M54,27 C52,12 60,6 72,8 C80,10 84,18 84,27 Z" fill="#d62b24" />
        <path d="M54,22 H84" stroke="#1a1a1a" strokeWidth="2.6" /><rect x="65" y="20" width="5" height="4" fill="#ffd45a" />
        <path d="M54,27 H84" stroke="#fff" strokeWidth="3" />
        <path d="M78,13 C90,14 98,19 104,24" fill="none" stroke="#d62b24" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="105" cy="24.5" r="3.2" fill="#fff" />
        <circle cx="70" cy="-1" r="9" fill="#f6cfa8" />
        <path d="M61,1 C61,15 79,15 79,1 C75,6 65,6 61,1 Z" fill="#fff" />
        <circle cx="67" cy="-2" r="1.1" fill="#2a1a10" /><circle cx="74" cy="-2" r="1.1" fill="#2a1a10" />
        <circle cx="64.5" cy="1.5" r="1.8" fill="#f09a8a" opacity=".7" />
        <path d="M60,-4 C62,-19 78,-21 86,-10 L80,-4 Z" fill="#d62b24" />
        <rect x="59" y="-6" width="21" height="5" rx="2.5" fill="#fff" />
        <circle cx="87" cy="-10" r="4" fill="#fff" />
        {/* reins to the nearest reindeer */}
        <path d="M105,24 C130,12 150,14 180,17" fill="none" stroke="#3a2410" strokeWidth="1.2" transform="translate(0,2)" />
      </g>
    </svg>
  );
}
