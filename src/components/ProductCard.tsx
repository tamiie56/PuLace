"use client";
import { useState } from "react";
import Link from "next/link";
import Img from "./Img";
import Stars from "./Stars";
import { HeartIcon } from "./Icons";
import { ratingOf, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function ProductCard({ p }: { p: Product }) {
  const [color, setColor] = useState(p.colors[0]);
  const { wishlist, toggleWish, addToCart, notify } = useStore();
  const liked = wishlist.includes(p.id);
  const { rating, count } = ratingOf(p);
  const href = `/products/${p.id}`;

  return (
    <article className="gem-cap card-in group mt-2 flex flex-col rounded-lg border border-white bg-gradient-to-b from-white to-[#fcefe0] p-2.5 pt-4 shadow-sm transition duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden rounded-md bg-[#f8e5cf]">
        <Link href={href} aria-label={p.name} className="block h-full w-full">
          <Img src={p.img} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <span className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 bg-gradient-to-b from-white/55 to-transparent" aria-hidden="true" />
        {p.oldPrice ? (
          <span className="pointer-events-none absolute left-2 top-2 z-[2] bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Sale</span>
        ) : p.tags.includes("new") ? (
          <span className="pointer-events-none absolute left-2 top-2 bg-ink px-2 py-0.5 text-[10px] font-bold uppercase text-lime">New</span>
        ) : null}
        <button
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => { toggleWish(p.id); notify(liked ? "Removed from wishlist" : "Saved to wishlist"); }}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition hover:scale-110 ${liked ? "text-red-600" : "text-ink"}`}
        >
          <HeartIcon width={16} height={16} filled={liked} />
        </button>
        <button
          onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, color })}
          className="absolute inset-x-0 bottom-0 bg-ink/90 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white transition md:translate-y-full md:group-hover:translate-y-0"
        >
          Add to Cart
        </button>
      </div>
      <div className="px-1 pb-1 pt-3">
        <Link href={href} className="line-clamp-2 min-h-[2.4em] text-[12px] font-semibold leading-snug hover:underline">{p.name}</Link>
        <p className="mt-2 text-sm font-bold">
          ${p.price.toFixed(2)}
          {p.oldPrice && <span className="ml-2 text-xs font-normal text-neutral-400 line-through">${p.oldPrice.toFixed(2)}</span>}
        </p>
        <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-neutral-500">
          <Stars value={rating} size={11} /> ({count})
        </div>
        <div className="mt-2.5 flex gap-2">
          {p.colors.map((c) => (
            <button
              key={c}
              aria-label={`Color ${c}`}
              onClick={() => setColor(c)}
              style={{ background: c }}
              className={`h-3.5 w-3.5 rounded-full border border-neutral-300 ring-offset-2 transition ${color === c ? "ring-1 ring-ink" : ""}`}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
