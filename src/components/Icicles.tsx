// Hanging icicles, drawn as one SVG (deterministic, no hydration mismatch)
export default function Icicles() {
  const n = 46, w = 1000 / n;
  const polys = Array.from({ length: n }, (_, i) => {
    const len = 22 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1) * 58;
    const x = i * w;
    return `M${x},0 L${x + w},0 L${x + w / 2},${len} Z`;
  }).join(" ");
  return (
    <div className="icicles" aria-hidden="true">
      <svg viewBox="0 0 1000 96" preserveAspectRatio="none" width="100%" height="96">
        <defs>
          <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
            <stop offset="1" stopColor="#8ff3ff" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <path d={polys} fill="url(#ice)" />
      </svg>
    </div>
  );
}
