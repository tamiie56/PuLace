"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import FestiveBanner from "./FestiveBanner";
import DeliveryStrip from "./DeliveryStrip";
import Reveal from "./Reveal";
import PandalArt from "./PandalArt";
import { products } from "@/lib/products";
import { categories } from "@/lib/images";

const sorts = [
  { v: "featured", l: "Featured" },
  { v: "low", l: "Price: Low to High" },
  { v: "high", l: "Price: High to Low" },
  { v: "name", l: "Name: A–Z" },
];

export default function ProductsView() {
  const sp = useSearchParams();
  const category = sp.get("category");
  const tag = sp.get("tag");
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    let r = products.filter((p) => {
      if (category && !p.categories.includes(category)) return false;
      if (tag && !p.tags.includes(tag as "new" | "sale" | "best")) return false;
      if (q && !`${p.name} ${p.brand} ${p.categories.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [category, tag, q, sort]);

  const title = q ? `Results for “${sp.get("q")}”` : category ? category.toUpperCase() : tag === "new" ? "New In" : tag === "sale" ? "Sale" : "All Products";

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide transition duration-200 hover:-translate-y-0.5 ${active ? "chip-active border-ink bg-ink text-lime" : "border-neutral-300 bg-white/60 hover:border-lime hover:shadow-md"}`;

  const subtitle = q ? "Fresh for Pujo — here is what we found." : category ? `Pujo-ready ${category} sneakers, gift-boxed and waiting.` : tag === "sale" ? "Shashthi deals that won't last. Grab them before Pujo." : tag === "new" ? "The newest Pujo drops, just in for Mahalaya." : "The Durga Puja 2027 collection — comfy soles, Pujo gift box free over $75.";

  return (
    <section className="mx-auto max-w-page px-4 py-8 sm:px-6">
      <FestiveBanner crumb="Products" kicker="✦ Durga Puja 2027 Collection" title={title} subtitle={subtitle} />
      <DeliveryStrip />

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto px-1 pb-2 pt-1">
        <Link href="/products" className={chip(!category && !tag && !q)}>All</Link>
        <Link href="/products?tag=new" className={chip(tag === "new")}>✦ New</Link>
        <Link href="/products?tag=sale" className={chip(tag === "sale")}>🎁 Sale</Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/products?category=${c.slug}`} className={chip(category === c.slug)}>{c.name}</Link>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-b border-neutral-200 pb-4">
        <p className="text-xs text-neutral-600">{list.length} product{list.length === 1 ? "" : "s"}</p>
        <label className="flex items-center gap-2 text-xs">
          Sort by
          <span className="relative inline-flex">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none border border-neutral-300 bg-white py-1.5 pl-3 pr-9 text-xs outline-none">
              {sorts.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" /></svg>
          </span>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <PandalArt className="float-soft" />
          <p className="mt-4 text-sm text-neutral-600">Nothing found. Try another search — or browse the whole Pujo collection.</p>
          <Link href="/products" className="mt-4 inline-block bg-ink px-6 py-3 text-xs font-bold uppercase tracking-wider text-white">View all products</Link>
        </div>
      ) : (
        <Reveal className="mt-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </Reveal>
      )}
    </section>
  );
}
