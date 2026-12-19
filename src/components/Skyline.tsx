// Bengal village-pandal skyline: tal/coconut palms and distant chala (curved-roof) huts behind, a grand pandal with
// chala roofs, a stepped shikhara tower, bamboo flag poles and softly glowing arched windows in front.
const BASE = 320;

// Curved Bengal "chala" roof (eaves sweep up at the corners).
const chala = (cx: number, base: number, w: number, h: number) =>
  `M${cx - w - 14},${base + 2} Q${cx - w * 0.5},${base - 6} ${cx},${base - h} Q${cx + w * 0.5},${base - 6} ${cx + w + 14},${base + 2} Z`;

function Roof({ cx, base, w, h, gold = true }: { cx: number; base: number; w: number; h: number; gold?: boolean }) {
  const top = base - h;
  return (
    <g>
      <path d={chala(cx, base, w, h)} />
      <rect x={cx - 1.5} y={top - 20} width="3" height="22" />
      {gold && <circle cx={cx} cy={top - 24} r="4" fill="#f2a922" />}
    </g>
  );
}

// Stepped temple tower with an amalaka, a kalash and a little flag.
export function Shikhara({ cx, base, w, tiers = 5, th = 22, gold = true }: { cx: number; base: number; w: number; tiers?: number; th?: number; gold?: boolean }) {
  const rows = Array.from({ length: tiers }, (_, t) => {
    const tw = w * (1 - 0.15 * t);
    return <g key={t}><rect x={cx - tw / 2} y={base - (t + 1) * th} width={tw} height={th + 1} /><rect x={cx - tw / 2 - 4} y={base - (t + 1) * th - 3} width={tw + 8} height="4" /></g>;
  });
  const topY = base - tiers * th - 3;
  const tw = w * (1 - 0.15 * (tiers - 1));
  return (
    <g>
      {rows}
      <ellipse cx={cx} cy={topY - 5} rx={tw * 0.58} ry="8" />
      <rect x={cx - 1.5} y={topY - 36} width="3" height="28" />
      <ellipse cx={cx} cy={topY - 38} rx="4.2" ry="5.6" fill={gold ? "#f2a922" : "currentColor"} />
      {gold && <path d={`M${cx + 1.5},${topY - 34} L${cx + 17},${topY - 29} L${cx + 1.5},${topY - 24} Z`} fill="#e03a3e" />}
    </g>
  );
}

// Bamboo pole carrying a flag.
export function Pole({ x, top, base = BASE, gold = true }: { x: number; top: number; base?: number; gold?: boolean }) {
  return (
    <g>
      <rect x={x - 2.5} y={top} width="5" height={base - top} />
      {gold && <path d={`M${x + 2.5},${top + 2} L${x + 34},${top + 12} L${x + 2.5},${top + 24} Z`} fill="#e03a3e" />}
      <circle cx={x} cy={top - 3} r="4" fill={gold ? "#f2a922" : "currentColor"} />
    </g>
  );
}

// Tal / coconut palm silhouette (trunk + drooping fronds).
function Palm({ x, h, lean, color }: { x: number; h: number; lean: number; color: string }) {
  const tx = x + lean, ty = BASE - h;
  const fronds = [-165, -140, -112, -85, -58, -32, -12].map((deg, i) => {
    const a = (deg * Math.PI) / 180, L = 46 + (i % 3) * 8;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + 16;
    return `M${tx},${ty} Q${tx + Math.cos(a) * L * 0.5},${ty + Math.sin(a) * L * 0.55 - 12} ${ex.toFixed(1)},${ey.toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      <path d={`M${x},${BASE} Q${x + lean * 0.2},${BASE - h * 0.55} ${tx},${ty}`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <path d={fronds} fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx={tx} cy={ty + 3} r="4" fill={color} />
    </g>
  );
}

const win = (x: number, y: number, k: number) => (
  <path key={`${x}-${y}`} className="bulb" style={{ animationDelay: `${(k % 5) * 0.4}s` }} d={`M${x},${y} v-14 a6 6 0 0 1 12 0 v14 Z`} fill="#ffd56b" opacity=".85" />
);

export default function Skyline({ className = "" }: { className?: string }) {
  const palms = [[40, 150, 14], [210, 118, -10], [560, 132, 12], [640, 96, -8], [1190, 108, 10], [1300, 140, -12], [1530, 124, 12]];
  return (
    <svg className={className} viewBox={`0 0 1600 ${BASE}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {/* back layer: palms + distant chala huts */}
      <g fill="#4d1019" opacity=".85">
        {palms.map(([x, h, l]) => <Palm key={x} x={x} h={h} lean={l} color="#4d1019" />)}
        <rect x="90" y={BASE - 46} width="96" height="46" /><Roof cx={138} base={BASE - 46} w={56} h={46} gold={false} />
        <rect x="1380" y={BASE - 44} width="90" height="44" /><Roof cx={1425} base={BASE - 44} w={54} h={44} gold={false} />
        <rect x="0" y={BASE - 30} width="1600" height="30" />
        <Pole x={70} top={190} gold={false} />
        <Pole x={1560} top={180} gold={false} />
      </g>
      {/* front layer */}
      <g fill="#1a0508">
        <rect x="0" y={BASE - 22} width="1600" height="22" />
        {/* left pandal */}
        <rect x="250" y={BASE - 70} width="190" height="70" />
        <Roof cx={345} base={BASE - 70} w={100} h={62} />
        <Pole x={235} top={110} />
        <Pole x={455} top={135} />
        {/* grand pandal */}
        <rect x="720" y={BASE - 80} width="520" height="80" />
        <Shikhara cx={980} base={BASE - 80} w={170} tiers={5} th={25} />
        <Roof cx={812} base={BASE - 80} w={70} h={52} />
        <Roof cx={1148} base={BASE - 80} w={70} h={52} />
        <Pole x={700} top={60} />
        <Pole x={1262} top={60} />
        {/* right pandal */}
        <rect x="1330" y={BASE - 60} width="150" height="60" />
        <Roof cx={1405} base={BASE - 60} w={80} h={56} />
      </g>
      {/* glowing windows */}
      <g>
        {[760, 800, 840, 1120, 1160, 1200].map((x, k) => win(x, BASE - 22, k))}
        {[300, 340, 380].map((x, k) => win(x, BASE - 22, k + 2))}
        {[1370, 1412].map((x, k) => win(x, BASE - 22, k + 1))}
        <path className="bulb" d="M965,300 v-34 a15 15 0 0 1 30 0 v34 Z" fill="#ffd56b" opacity=".9" />
      </g>
    </svg>
  );
}

// Single-colour pandal row (uses currentColor) for light bands such as the Pujo greeting band.
export function PandalRow({ className = "" }: { className?: string }) {
  const B = 120;
  return (
    <svg className={className} viewBox="0 0 1600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="100" width="1600" height="20" />
        <path d={chala(260, 100, 70, 44)} /><Pole x={170} top={30} base={100} gold={false} /><Pole x={350} top={40} base={100} gold={false} />
        <Shikhara cx={800} base={100} w={110} tiers={4} th={17} gold={false} />
        <path d={chala(690, 100, 52, 36)} /><path d={chala(910, 100, 52, 36)} />
        <Pole x={590} top={14} base={100} gold={false} /><Pole x={1010} top={14} base={100} gold={false} />
        <path d={chala(1340, 100, 66, 42)} /><Pole x={1250} top={34} base={100} gold={false} /><Pole x={1430} top={28} base={100} gold={false} />
        <rect x="0" y={B - 1} width="1600" height="1" />
      </g>
    </svg>
  );
}
