import Link from "next/link";
import { ArrowRight } from "./Icons";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { Lantern } from "./Decor";
import { products } from "@/lib/products";

export default function BestSellers() {
  const best = products.filter((p) => p.tags.includes("best")).slice(0, 6);
  return (
    <section id="best" className="relative mx-auto max-w-page scroll-mt-24 px-4 pt-12 sm:px-6">
      {/* swinging Pujo lamps hanging into the header row */}
      <div className="pointer-events-none absolute left-[42%] top-0 hidden gap-5 md:flex" aria-hidden="true">
        <Lantern id="a" color="#c1121f" len={10} className="swing" />
        <Lantern id="b" color="#ffb02e" len={30} className="swing [animation-delay:-1s]" />
        <Lantern id="c" color="#f08a24" len={18} className="swing [animation-delay:-2s]" />
        <Lantern id="d" color="#e03a3e" len={36} className="swing [animation-delay:-.5s]" />
      </div>

      <div className="mb-6 flex items-end justify-between">
        <SectionTitle bn="নতুন পূজার সাজ">Latest Pujo Drops</SectionTitle>
        <Link href="/products" className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide hover:underline">View All <ArrowRight /></Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {best.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
