"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Img from "./Img";
import { ArrowRight } from "./Icons";
import SectionTitle from "./SectionTitle";
import { categories } from "@/lib/images";
import { products } from "@/lib/products";

// Hover (mouse) or click/tap/focus a tile to expand it (accordion); the others shrink. Mobile keeps a simple 2-column grid of links.
export default function Categories() {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  // small hover-intent delay: quickly sweeping the mouse across tiles no longer makes them jump around
  const hover = (i: number) => { cancel(); timer.current = setTimeout(() => setActive(i), 90); };
  const pick = (i: number) => { cancel(); setActive(i); };
  useEffect(() => cancel, []);
  const count = (slug: string) => products.filter((p) => p.categories.includes(slug)).length;

  return (
    <section id="shop" className="mx-auto max-w-page scroll-mt-24 px-4 pt-12 sm:px-6">
      <div className="mb-6 flex items-end justify-between">
        <SectionTitle bn="পূজার বাছাই">Shop by Category</SectionTitle>
        <Link href="/products" className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide hover:underline">View All <ArrowRight /></Link>
      </div>

      {/* mobile / tablet: plain grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
        {categories.map((c) => (
          <Link key={c.name} href={`/products?category=${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-900">
            <Img src={c.img} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c0508]/85 via-[#1c0508]/10 to-[#1c0508]/20" />
            <div className="absolute inset-x-0 bottom-4 text-center text-white">
              <p className="font-display text-xl font-semibold tracking-wide">{c.name}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider">Shop Now</p>
            </div>
          </Link>
        ))}
      </div>

      {/* desktop: expanding accordion */}
      <div className="hidden h-[340px] gap-3 md:flex lg:h-[380px]" role="tablist" aria-label="Shop by category">
        {categories.map((c, i) => {
          const open = i === active;
          return (
            <div
              key={c.name}
              role="tab"
              tabIndex={0}
              aria-expanded={open}
              aria-selected={open}
              onClick={() => pick(i)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") hover(i); }}
              onPointerLeave={cancel}
              onFocus={() => pick(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } }}
              className="cat-tile group relative min-w-0 cursor-pointer overflow-hidden rounded-[22px] bg-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-lime"
              style={{ flexGrow: open ? 4.2 : 1, flexBasis: 0 }}
            >
              <Img src={c.img} alt={c.name} className="cat-img absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c0508]/90 via-[#1c0508]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white lg:p-5">
                <p className={`origin-bottom-left font-display text-3xl font-semibold leading-tight tracking-wide transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] ${open ? "scale-100" : "scale-[.62]"}`}>{c.name}</p>
                <p className={`mt-1 text-[11px] font-semibold text-lime transition-opacity duration-700 ${open ? "opacity-100" : "opacity-80"}`}>{count(c.slug)} styles</p>
                <div className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "mt-3 max-h-12 opacity-100 delay-300" : "max-h-0 opacity-0"}`}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 bg-lime px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-ink transition hover:brightness-110"
                  >
                    Shop Now <ArrowRight width={14} height={14} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
