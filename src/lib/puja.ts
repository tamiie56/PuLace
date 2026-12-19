// Durga Puja 2027 (Sharodotsab). Dates are *expected* — the final tithi timings follow the panjika, so change
// them here once the official calendar is confirmed and the whole site updates.
export const MAHALAYA_DATE = new Date(2027, 8, 29, 0, 0, 0);  // 29 Sep 2027 (expected, Mahalaya / Aagomoni)
export const PUJA_DATE = new Date(2027, 9, 5, 0, 0, 0);       // 5 Oct 2027 (expected, Maha Shashthi — Pujo begins)

export const PUJO_CODE = "PUJO10";
export const CODES = ["PUJO10", "DURGA10"];

export function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60, done: ms === 0 };
}
