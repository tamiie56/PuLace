import { u } from "./images";

export type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  categories: string[]; // men | women | kids | running | casual | slides
  tags: ("new" | "sale" | "best")[];
  img: string;
  colors: string[];
};

export const products: Product[] = [
  { id: 1, name: "Nike Air Force 1 '07", brand: "Nike", price: 110, categories: ["men", "casual"], tags: ["best"], img: u("1595950653106-6c9ebd614d3a"), colors: ["#111111", "#e5e5e5", "#d4d4d4"] },
  { id: 2, name: "New Balance 530", brand: "New Balance", price: 120, categories: ["women", "casual"], tags: ["best"], img: u("1539185441755-769473a23570"), colors: ["#b5b5b5", "#d6d6d6", "#9a9a9a"] },
  { id: 3, name: "Jordan 4 Retro", brand: "Jordan", price: 210, categories: ["men"], tags: ["best"], img: u("1608231387042-66d1773070a5"), colors: ["#111111", "#4b4b4b", "#6f7468"] },
  { id: 4, name: "Adidas Campus 00s", brand: "Adidas", price: 100, categories: ["men", "casual"], tags: ["best"], img: u("1556906781-9a412961c28c"), colors: ["#111111", "#d9d9d9", "#e8e8e8"] },
  { id: 5, name: "Converse Chuck 70 Hi", brand: "Converse", price: 95, categories: ["women", "casual"], tags: ["best"], img: u("1525966222134-fcfa99b8ae77"), colors: ["#111111", "#d6d6d6", "#ececec"] },
  { id: 6, name: "Nike Dunk Low", brand: "Nike", price: 115, categories: ["men", "women"], tags: ["best"], img: u("1579338559194-a162d19bf842"), colors: ["#2f4a3a", "#d6d6d6", "#e8e8e8"] },
  { id: 7, name: "Nike Air Zoom Pegasus", brand: "Nike", price: 130, categories: ["running", "men"], tags: ["new"], img: u("1542291026-7eec264c27ff"), colors: ["#c2261f", "#111111", "#e5e5e5"] },
  { id: 8, name: "Adidas Ultraboost Light", brand: "Adidas", price: 190, categories: ["running", "women"], tags: ["new"], img: u("1549298916-b41d501d3772"), colors: ["#e5e5e5", "#111111", "#7a8aa0"] },
  { id: 9, name: "Nike Free RN Flyknit", brand: "Nike", price: 150, oldPrice: 180, categories: ["running", "men"], tags: ["sale"], img: u("1460353581641-37baddab0fa2"), colors: ["#a3211c", "#111111", "#d6d6d6"] },
  { id: 10, name: "Puma Suede Classic", brand: "Puma", price: 80, oldPrice: 100, categories: ["casual", "women"], tags: ["sale"], img: u("1600185365926-3a2ce3cdb9eb"), colors: ["#1f3b66", "#111111", "#b04a3a"] },
  { id: 11, name: "Reebok Club C 85", brand: "Reebok", price: 90, categories: ["casual", "men"], tags: ["new"], img: u("1543508282-6319a3e2621f"), colors: ["#f2f2f2", "#d9d3c3", "#2f4a3a"] },
  { id: 12, name: "Vans Old Skool", brand: "Vans", price: 75, oldPrice: 90, categories: ["casual", "women"], tags: ["sale"], img: u("1514989940723-e8e51635b782"), colors: ["#111111", "#2a4b8d", "#d6d6d6"] },
  { id: 13, name: "Nike Air Max 90", brand: "Nike", price: 140, categories: ["men", "casual"], tags: ["new"], img: u("1606107557195-0e29a4b5b4aa"), colors: ["#e5e5e5", "#111111", "#c2261f"] },
  { id: 14, name: "Jordan 1 Mid (Kids)", brand: "Jordan", price: 85, categories: ["kids"], tags: ["new"], img: u("1600269452121-4f2416e55c28"), colors: ["#c2261f", "#111111", "#e5e5e5"] },
  { id: 15, name: "Adidas Superstar (Kids)", brand: "Adidas", price: 65, oldPrice: 80, categories: ["kids", "casual"], tags: ["sale"], img: u("1515955656352-a1fa3ffcd111"), colors: ["#f2f2f2", "#111111", "#2a4b8d"] },
  { id: 16, name: "Nike Revolution (Kids)", brand: "Nike", price: 55, categories: ["kids", "running"], tags: [], img: u("1552346154-21d32810aba3"), colors: ["#2a4b8d", "#111111", "#e5e5e5"] },
  { id: 17, name: "Nike Victori One Slide", brand: "Nike", price: 35, categories: ["slides", "men"], tags: ["best"], img: u("1562183241-b937e95585b6"), colors: ["#111111", "#e5e5e5", "#2a4b8d"] },
  { id: 18, name: "Adidas Adilette Slide", brand: "Adidas", price: 30, categories: ["slides", "women"], tags: [], img: u("1518002171953-a080ee817e1f"), colors: ["#111111", "#f2f2f2", "#7a8aa0"] },
  { id: 19, name: "Puma Softride Slide", brand: "Puma", price: 28, oldPrice: 38, categories: ["slides"], tags: ["sale"], img: u("1511556532299-8f662fc26c06"), colors: ["#111111", "#d6d6d6", "#b04a3a"] },
  { id: 20, name: "Asics Gel-Kayano 14", brand: "Asics", price: 160, categories: ["running", "men"], tags: ["new"], img: u("1605348532760-6753d2c43329"), colors: ["#d6d6d6", "#111111", "#7a8aa0"] },
  { id: 21, name: "Converse Run Star Hike", brand: "Converse", price: 100, categories: ["women", "casual"], tags: [], img: u("1587563871167-1ee9c731aefb"), colors: ["#111111", "#f2f2f2", "#d9d3c3"] },
  { id: 22, name: "New Balance 574", brand: "New Balance", price: 100, categories: ["men", "casual"], tags: [], img: u("1560769629-975ec94e6a86"), colors: ["#7a7f86", "#111111", "#2a4b8d"] },
  { id: 23, name: "Saucony Jazz 81", brand: "Saucony", price: 90, oldPrice: 110, categories: ["women", "casual"], tags: ["sale"], img: u("1597248881519-db089d3744a5"), colors: ["#7a8aa0", "#d9d3c3", "#111111"] },
  { id: 24, name: "Nike Air Max Plus", brand: "Nike", price: 175, categories: ["men", "running"], tags: ["new", "best"], img: u("1620794341491-76be6eeb6946"), colors: ["#111111", "#c2261f", "#e5e5e5"] },
];

export const getProduct = (id: number) => products.find((p) => p.id === id);

export function ratingOf(p: Product) {
  return { rating: Math.round((4.1 + ((p.id * 7) % 9) / 10) * 10) / 10, count: 120 + p.id * 53 };
}

export function detailsOf(p: Product) {
  const i = products.findIndex((x) => x.id === p.id);
  const n = products.length;
  const { rating, count } = ratingOf(p);
  const c5 = Math.round(count * 0.68), c4 = Math.round(count * 0.2), c3 = Math.round(count * 0.08), c2 = Math.round(count * 0.03);
  const c1 = Math.max(0, count - c5 - c4 - c3 - c2);
  return {
    rating,
    count,
    sku: `ST-${p.categories[0].slice(0, 3).toUpperCase()}-${String(p.id).padStart(4, "0")}`,
    gallery: [p.img, products[(i + 1) % n].img, products[(i + 2) % n].img],
    breakdown: [
      { star: 5, n: c5 }, { star: 4, n: c4 }, { star: 3, n: c3 }, { star: 2, n: c2 }, { star: 1, n: c1 },
    ],
    description: `${p.name} by ${p.brand} is crafted for all-day comfort and lasting style. A cushioned midsole, breathable upper and grippy outsole keep you confident from the first step — whether you're training, commuting or just out with friends. Carefully selected materials, delivered to your door.`,
  };
}

export type Review = { id: number; name: string; rating: number; date: string; text: string; helpful: number };

export const sampleReviews: Review[] = [
  { id: 1, name: "Rafi H.", rating: 5, date: "Aug 15, 2026", text: "Excellent quality, exactly like the photos. Performs great from day one.", helpful: 5 },
  { id: 2, name: "Sadia K.", rating: 4, date: "Aug 3, 2026", text: "Really nice finish. Arrived quickly and was well packed.", helpful: 3 },
  { id: 3, name: "Nabil A.", rating: 5, date: "Jul 21, 2026", text: "Great value. My friends keep asking where I got them from.", helpful: 6 },
  { id: 4, name: "Tania M.", rating: 5, date: "Sep 9, 2026", text: "Sturdy and looks even better in person. Totally worth it.", helpful: 8 },
  { id: 5, name: "Imran P.", rating: 4, date: "Jun 28, 2026", text: "Solid build and comfortable to use. Would buy again.", helpful: 2 },
  { id: 6, name: "Mitu S.", rating: 5, date: "Jun 12, 2026", text: "True to size and super comfy. Fast delivery too.", helpful: 4 },
];
