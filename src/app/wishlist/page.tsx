"use client";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ProductCard from "@/components/ProductCard";
import FestiveBanner from "@/components/FestiveBanner";
import Reveal from "@/components/Reveal";
import { Lantern } from "@/components/Decor";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <PageShell>
      <section className="mx-auto max-w-page px-4 py-8 sm:px-6">
        <FestiveBanner crumb="Wishlist" kicker="🪔 Make a Pujo wish…" title={`My Wish List (${items.length})`} subtitle="Everything you've hearted — ready for a Pujo gift box." />

        {items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="flex gap-3" aria-hidden="true">
              <Lantern id="w1" color="#c1121f" len={20} className="swing" />
              <Lantern id="w2" color="#ffb02e" len={40} className="swing [animation-delay:-1s]" />
              <Lantern id="w3" color="#f08a24" len={28} className="swing [animation-delay:-2s]" />
            </div>
            <p className="mt-4 max-w-sm text-sm text-neutral-600">Your wish list is empty — make a Pujo wish! Tap the heart on any sneaker to add it.</p>
            <Link href="/products" className="mt-6 bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-lime transition hover:brightness-125">Browse sneakers 🎁</Link>
          </div>
        ) : (
          <Reveal className="mt-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {items.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </Reveal>
        )}
      </section>
    </PageShell>
  );
}
