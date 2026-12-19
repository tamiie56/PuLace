// Eid-ul-Fitr 2027 (1 Shawwal 1448 AH). Dates are *expected* — the final dates follow the moon sighting,
// so change them here once the official announcement is made and the whole site updates.
export const RAMADAN_START = new Date(2027, 1, 8, 0, 0, 0);  // 8 Feb 2027 (expected, 1 Ramadan 1448)
export const EID_DATE = new Date(2027, 2, 10, 0, 0, 0);       // 10 Mar 2027 (expected in Bangladesh)

export const EID_CODE = "EID10";
export const CODES = ["EID10", "RAMADAN10"];

export function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60, done: ms === 0 };
}
