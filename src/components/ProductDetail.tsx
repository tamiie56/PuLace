"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Img from "./Img";
import Stars from "./Stars";
import ProductCard from "./ProductCard";
import DeliveryStrip from "./DeliveryStrip";
import ConfettiBurst from "./ConfettiBurst";
import Reveal from "./Reveal";
import { Lantern } from "./Decor";
import { HeartIcon, ReturnIcon, ShieldIcon, TruckIcon } from "./Icons";
import { detailsOf, products, sampleReviews, type Product, type Review } from "@/lib/products";
import { useStore } from "@/lib/store";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ProductDetail({ product: p }: { product: Product }) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWish, notify } = useStore();
  const d = detailsOf(p);

  const [burst, setBurst] = useState(0);
  const [added, setAdded] = useState(false);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(p.colors[0]);
  const liked = wishlist.includes(p.id);

  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [stars, setStars] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  const related = products.filter((x) => x.id !== p.id && x.categories.some((c) => p.categories.includes(c))).slice(0, 5);
  const add = () => {
    addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, color }, qty);
    setBurst((b) => b + 1); setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  const copyCode = () => { try { navigator.clipboard?.writeText("PUJO10"); } catch {} notify("Code PUJO10 copied 🎁"); };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (stars === 0) return setErr("Please select a star rating.");
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (text.trim().length < 5) return setErr("Please write a short review.");
    setErr("");
    setReviews((r) => [{ id: Date.now(), name: name.trim(), rating: stars, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), text: text.trim(), helpful: 0 }, ...r]);
    setStars(0); setName(""); setText("");
    notify("Thanks for your review!");
  };

  const maxN = Math.max(...d.breakdown.map((b) => b.n));

  return (
    <div className="mx-auto max-w-page px-4 py-8 sm:px-6">
      <p className="text-xs text-neutral-500">
        <Link href="/" className="hover:underline">Home</Link> / <Link href={`/products?category=${p.categories[0]}`} className="hover:underline">{cap(p.categories[0])}</Link> / <b className="text-ink">{p.name}</b>
      </p>
      <DeliveryStrip className="mt-4" />
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{p.name}</h1>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span>Brand: <b>{p.brand}</b></span>
        <span className="flex items-center gap-1.5"><Stars value={d.rating} size={13} /> {d.count} reviews</span>
        <span>SKU: <b>{d.sku}</b></span>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-[1.05fr_1fr_300px]">
        {/* gallery */}
        <div>
          <div className="arch-top relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f8e5cf] shadow-[0_10px_30px_rgba(242,169,34,.2)]">
            <Img src={d.gallery[active]} alt={p.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {d.gallery.map((g, i) => (
              <button key={i} onClick={() => setActive(i)} aria-label={`Image ${i + 1}`} className={`aspect-[4/3] overflow-hidden rounded-lg border-2 bg-[#f8e5cf] transition duration-200 hover:-translate-y-1 ${active === i ? "border-lime shadow-[0_6px_16px_rgba(242,169,34,.4)]" : "border-transparent"}`}>
                <Img src={g} alt={`${p.name} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* info */}
        <div>
          <p className="text-3xl font-bold">
            ${p.price.toFixed(2)}
            {p.oldPrice && <span className="ml-3 text-lg font-normal text-neutral-400 line-through">${p.oldPrice.toFixed(2)}</span>}
          </p>
          <p className="mt-1 text-xs font-bold text-green-600">In Stock</p>
          <p className="mt-4 text-sm leading-7 text-neutral-700">{d.description}</p>

          <div className="mt-4 flex items-center gap-2 text-xs">
            Color:
            {p.colors.map((c) => (
              <button key={c} aria-label={`Color ${c}`} onClick={() => setColor(c)} style={{ background: c }} className={`h-5 w-5 rounded-full border border-neutral-300 ring-offset-2 ${color === c ? "ring-2 ring-ink" : ""}`} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded border border-neutral-300">
              <button className="px-4 py-3" aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button className="px-4 py-3" aria-label="Increase" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <div className="relative">
              <button onClick={add} className={`min-w-[170px] rounded px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition ${added ? "bg-red-700 text-white" : "bg-lime hover:brightness-95"}`}>
                {added ? <span className="gift-open">🎁 Added!</span> : "Add to Cart"}
              </button>
              <ConfettiBurst trigger={burst} />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <button onClick={() => { add(); router.push("/cart"); }} className="rounded border-2 border-ink px-10 py-3 text-xs font-bold uppercase tracking-wider transition hover:bg-ink hover:text-white">Buy Now</button>
            <button onClick={() => { toggleWish(p.id); notify(liked ? "Removed from wishlist" : "Saved to wishlist"); }} className="flex items-center gap-2 rounded border border-neutral-300 px-5 py-3 text-xs font-semibold transition hover:border-ink">
              <HeartIcon width={16} height={16} filled={liked} className={liked ? "text-red-600" : ""} /> {liked ? "In wishlist" : "Add to wishlist"}
            </button>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-neutral-700">
            {[`Type: ${cap(p.categories[0])}`, `Brand: ${p.brand}`, "Shipping: Free over $75.00", "Returns: Free within 30 days"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="text-green-600">✓</span>{t}</li>
            ))}
          </ul>
          <p className="mt-5 text-xs">Category: <b>{p.categories.map(cap).join(", ")}</b></p>
          <p className="mt-1 text-xs">Tags: <b>{[p.brand.toLowerCase(), ...p.categories, ...p.tags].join(", ")}</b></p>
        </div>

        {/* aside */}
        <aside className="space-y-4 md:col-span-2 lg:col-span-1">
          <div className="arch-top sparkling relative overflow-hidden rounded-xl bg-[#2b0a0f] px-6 pb-6 pt-12 text-center text-white">
            <div className="pointer-events-none absolute right-4 top-0 flex gap-2" aria-hidden="true">
              <Lantern id="d1" color="#c1121f" len={14} className="swing" /><Lantern id="d2" color="#ffb02e" len={30} className="swing [animation-delay:-1.3s]" />
            </div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-lime">🪔 Pujo perks</p>
            <p className="mt-2 font-display text-2xl font-bold uppercase leading-tight">Step into<br />Pujo in style</p>
            <p className="mt-2 text-xs text-white/70">Free Pujo gift box over $75 · Pujo exchanges till 31 October</p>
            <button onClick={copyCode} className="mt-4 w-full rounded border-2 border-dashed border-lime/70 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-lime transition hover:bg-lime hover:text-ink">
              PUJO10 · tap to copy
            </button>
          </div>
          <div className="space-y-5 rounded-lg bg-[#fcecd9] p-6 text-sm text-neutral-700">
            <p className="flex gap-3"><TruckIcon width={22} height={22} className="shrink-0" />Free shipping on all orders over $75.00</p>
            <p className="flex gap-3"><ReturnIcon width={22} height={22} className="shrink-0" />Free returns within 30 days if you change your mind</p>
            <p className="flex gap-3"><ShieldIcon width={22} height={22} className="shrink-0" />100% secure payment and quality guarantee</p>
          </div>
        </aside>
      </div>

      {/* reviews */}
      <h2 className="mt-14 text-lg font-bold">Customer reviews ({d.count})</h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="h-fit rounded-lg bg-[#fcecd9] p-6">
          <div className="flex items-center gap-4">
            <span className="text-6xl font-bold">{d.rating}</span>
            <div>
              <Stars value={d.rating} size={15} />
              <p className="mt-1 text-xs text-neutral-600">Based on {d.count} reviews</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {d.breakdown.map((b) => (
              <div key={b.star} className="flex items-center gap-3 text-xs">
                <span className="w-10">{b.star} star</span>
                <div className="h-1.5 flex-1 rounded bg-neutral-200"><div className="h-full rounded bg-lime" style={{ width: `${(b.n / maxN) * 100}%` }} /></div>
                <span className="w-8 text-right">{b.n}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="max-h-[420px] space-y-5 overflow-y-auto pr-3">
            {reviews.map((r) => (
              <div key={r.id} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold">{r.name[0]}</span>
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-sm"><b>{r.name}</b><Stars value={r.rating} size={11} /><span className="text-xs text-neutral-400">{r.date}</span></p>
                  <p className="mt-1 text-sm text-neutral-800">{r.text}</p>
                  <button onClick={() => setReviews((all) => all.map((x) => (x.id === r.id ? { ...x, helpful: x.helpful + 1 } : x)))} className="mt-1 text-[11px] text-neutral-400 hover:text-ink">
                    Was this review helpful? 👍 {r.helpful}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-neutral-400">Scroll to see all reviews</p>
        </div>
      </div>

      {/* write review */}
      <form onSubmit={submitReview} noValidate className="mt-10 overflow-hidden rounded-lg border border-neutral-200">
        <div className="bg-mint px-6 py-4">
          <h3 className="font-bold">Write a review</h3>
          <p className="text-xs text-neutral-700">Share what you think about {p.name}.</p>
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div>
            <p className="text-xs text-neutral-600">Your rating</p>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button type="button" key={i} aria-label={`${i} star`} onClick={() => setStars(i)}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill={stars >= i ? "#f5b301" : "#d4d4d4"}><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" /></svg>
                </button>
              ))}
            </div>
            <p className="mt-5 text-xs text-neutral-600">Name</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-2 w-full rounded border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-ink" />
          </div>
          <div>
            <p className="text-xs text-neutral-600">Your review</p>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="How was the quality, fit and delivery?" className="mt-2 w-full resize-y rounded border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-ink" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-4 px-6 pb-6">
          {err && <p role="alert" className="text-xs font-medium text-red-600">{err}</p>}
          <button className="rounded bg-ink px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800">Submit Review</button>
        </div>
      </form>

      {/* related */}
      <h2 className="mt-14 flex items-center gap-2 text-lg font-bold"><span className="spin-slow inline-block text-[#d98c12]">✦</span> More Pujo picks</h2>
      <Reveal className="mt-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {related.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </Reveal>
    </div>
  );
}
