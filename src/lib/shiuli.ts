// Pre-rendered shiuli (night jasmine) flower sprite: five white petals around an orange stem — the flower of Sharat and Mahalaya.
export function makeShiuli(size = 64): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const m = size / 2;
  g.translate(m, m);
  for (let i = 0; i < 5; i++) {
    g.save();
    g.rotate((i * Math.PI * 2) / 5);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(size * 0.2, -size * 0.1, size * 0.18, -size * 0.42, 0, -size * 0.47);
    g.bezierCurveTo(-size * 0.18, -size * 0.42, -size * 0.2, -size * 0.1, 0, 0);
    g.fillStyle = "#fffdf7";
    g.fill();
    g.lineWidth = Math.max(1, size / 40);
    g.strokeStyle = "rgba(215,154,43,.65)";
    g.stroke();
    g.restore();
  }
  g.beginPath();
  g.arc(0, 0, size * 0.11, 0, Math.PI * 2);
  g.fillStyle = "#f0822a";
  g.fill();
  g.beginPath();
  g.arc(0, 0, size * 0.05, 0, Math.PI * 2);
  g.fillStyle = "#ffd27a";
  g.fill();
  return c;
}
