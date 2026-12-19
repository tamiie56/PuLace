// Kash phool (white kash grass) — the flower that announces Sharat and Mahalaya. Deterministic (no Math.random) so SSR and the browser agree.
export default function KashPhool({ className = "", stalks = 9, seed = 1, plume = "#fffaf0", stem = "#e6d3a6" }: { className?: string; stalks?: number; seed?: number; plume?: string; stem?: string }) {
  const rnd = (i: number, k: number) => { const x = Math.sin((i + 1) * 12.9898 + k * 78.233 + seed * 37.719) * 43758.5453; return x - Math.floor(x); };
  return (
    <svg className={className} viewBox="0 0 300 270" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g className="kash-sway">
        {Array.from({ length: stalks }, (_, i) => {
          const x = 18 + ((264 / Math.max(stalks - 1, 1)) * i) + (rnd(i, 1) - 0.5) * 16;
          const h = 120 + rnd(i, 2) * 120;
          const lean = (i - (stalks - 1) / 2) * 8 + (rnd(i, 3) - 0.5) * 26;
          const tx = x + lean, ty = 268 - h;
          const cx = x + lean * 0.1, cy = 268 - h * 0.55;
          const dx = tx - cx, dy = ty - cy, len = Math.hypot(dx, dy) || 1;
          const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
          const L = 46 + rnd(i, 4) * 26, W = 7 + rnd(i, 5) * 5;
          const bx = tx - ux * L, by = ty - uy * L;
          const mx = (bx + tx) / 2, my = (by + ty) / 2;
          const f = (n: number) => n.toFixed(1);
          const wisps = Array.from({ length: 9 }, (_, k) => {
            const t = (k + 1) / 10;
            const px = bx + (tx - bx) * t, py = by + (ty - by) * t;
            const side = k % 2 ? 1 : -1;
            const spread = W * (0.9 + 0.5 * Math.sin(t * Math.PI)) * side;
            return `M${f(px)},${f(py)} q${f(nx * spread * 0.9 + ux * 6)},${f(ny * spread * 0.9 + uy * 6)} ${f(nx * spread + ux * 11)},${f(ny * spread + uy * 11)}`;
          }).join(" ");
          return (
            <g key={i}>
              <path d={`M${f(x)},270 Q${f(cx)},${f(cy)} ${f(tx)},${f(ty)}`} fill="none" stroke={stem} strokeWidth="1.6" strokeLinecap="round" opacity=".85" />
              <path d={`M${f(bx)},${f(by)} Q${f(mx + nx * W * 1.5)},${f(my + ny * W * 1.5)} ${f(tx + ux * 9)},${f(ty + uy * 9)} Q${f(mx - nx * W * 1.5)},${f(my - ny * W * 1.5)} ${f(bx)},${f(by)} Z`} fill={plume} fillOpacity=".93" />
              <path d={wisps} fill="none" stroke={plume} strokeWidth=".9" strokeLinecap="round" opacity=".9" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
