// All images are high-resolution Unsplash photos so they stay sharp.
// To swap any image, just replace the photo ID.
export const u = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  { name: "MEN", slug: "men", img: u("1600185365926-3a2ce3cdb9eb") },
  { name: "WOMEN", slug: "women", img: u("1543508282-6319a3e2621f") },
  { name: "KIDS", slug: "kids", img: u("1514989940723-e8e51635b782") },
  { name: "RUNNING", slug: "running", img: u("1460353581641-37baddab0fa2") },
  { name: "CASUAL", slug: "casual", img: u("1525966222134-fcfa99b8ae77") },
  { name: "SLIDES", slug: "slides", img: u("1562183241-b937e95585b6") },
];

export const heatImg = u("1597045566677-8cf032ed6634", 1200);
export const pujoImg = u("1608231387042-66d1773070a5", 1400); // Jordan 4 Retro (Pujo gift-box feature image)
export const clubImg = u("1491553895911-0055eca6402d", 1200);

// Legacy: only referenced by the unused FrostSection component (kept so `next build` type-checks cleanly).
export const frostImg = u("1608231387042-66d1773070a5", 1400);
