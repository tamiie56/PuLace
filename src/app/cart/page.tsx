"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Img from "@/components/Img";
import FestiveBanner from "@/components/FestiveBanner";
import DeliveryStrip from "@/components/DeliveryStrip";
import ConfettiBurst from "@/components/ConfettiBurst";
import PandalArt from "@/components/PandalArt";
import { CODES } from "@/lib/puja";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const { cart, subtotal, changeQty, removeFromCart, clearCart, notify } = useStore();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);

  const discount = applied ? subtotal * 0.1 : 0;
  const shipping = cart.length === 0 || subtotal - discount >= 75 ? 0 : 8;
  const total = subtotal - discount + shipping;

  const [burst, setBurst] = useState(0);
  const net = subtotal - discount;
  const pct = cart.length === 0 ? 0 : Math.min(100, (net / 75) * 100);
  const reached = cart.length > 0 && net >= 75;
  const wasReached = useRef(false);
  useEffect(() => {
    if (reached && !wasReached.current) setBurst((b) => b + 1);
    wasReached.current = reached;
  }, [reached]);

  const apply = () => {
    if (CODES.includes(code.trim().toUpperCase())) { setApplied(true); setBurst((b) => b + 1); notify(`Code ${code.trim().toUpperCase()} applied — 10% off`); }
    else { setApplied(false); notify("Invalid promo code"); }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-page px-4 py-8 sm:px-6">
        <FestiveBanner crumb="Cart" kicker="🪔 Getting ready for Pujo" title="Your Pujo Cart" subtitle="Add a little more and delivery is on us — Pujo-ready." />
        <DeliveryStrip />

        {cart.length > 0 && (
          <div className="relative mt-5 rounded-xl border border-white bg-white/70 px-5 pb-4 pt-5">
            <p className="text-xs font-semibold">
              {reached ? "🎉 Unlocked: free shipping + free Pujo gift box!" : `Add $${(75 - net).toFixed(2)} more to unlock free shipping & a Pujo gift box`}
            </p>
            <div className="relative mt-5">
              <div className="h-3 overflow-hidden rounded-full bg-[#fdf3e6] shadow-inner">
                <div className="progress-candy h-full rounded-full transition-[width] duration-1000 ease-out" style={{ width: `${pct}%` }} />
              </div>
              <span className="bobble absolute -top-6 text-2xl transition-[left] duration-1000 ease-out" style={{ left: `calc(${pct}% - 18px)` }} aria-hidden="true">🪔</span>
              <span className={`absolute -right-1 -top-7 text-2xl ${reached ? "gift-open" : "opacity-70"}`} aria-hidden="true">🎁</span>
              <div className="absolute right-0 top-0"><ConfettiBurst trigger={burst} /></div>
            </div>
          </div>
        )}

        {cart.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <PandalArt className="float-soft" />
            <p className="mt-4 text-sm text-neutral-600">Your cart is empty — fill it with fresh Pujo kicks.</p>
            <Link href="/products" className="mt-6 bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-lime transition hover:brightness-125">Start shopping 🪔</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="hidden border-b pb-3 text-[11px] font-bold uppercase tracking-wide text-neutral-500 sm:grid sm:grid-cols-[1fr_120px_100px]">
                <span>Product</span><span>Quantity</span><span className="text-right">Total</span>
              </div>
              {cart.map((i) => (
                <div key={`${i.id}-${i.color}`} className="grid grid-cols-[90px_1fr] gap-4 border-b py-5 sm:grid-cols-[90px_1fr_120px_100px] sm:items-center">
                  <div className="h-[90px] w-[90px] overflow-hidden rounded bg-[#f8e5cf]">
                    <Img src={i.img} alt={i.name} className="h-full w-full object-cover mix-blend-multiply" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{i.name}</p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-neutral-500">Color <span className="h-3 w-3 rounded-full border" style={{ background: i.color }} /></p>
                    <p className="mt-1 text-xs text-neutral-500">${i.price.toFixed(2)} each</p>
                    <button onClick={() => removeFromCart(i.id, i.color)} className="mt-2 text-[11px] underline">Remove</button>
                  </div>
                  <div className="col-start-2 flex w-fit items-center border sm:col-start-auto">
                    <button className="px-3 py-1.5" onClick={() => changeQty(i.id, i.color, -1)} aria-label="Decrease">−</button>
                    <span className="w-8 text-center text-sm">{i.qty}</span>
                    <button className="px-3 py-1.5" onClick={() => changeQty(i.id, i.color, 1)} aria-label="Increase">+</button>
                  </div>
                  <p className="col-start-2 text-sm font-bold sm:col-start-auto sm:text-right">${(i.price * i.qty).toFixed(2)}</p>
                </div>
              ))}
              <div className="mt-5 flex justify-between text-xs">
                <Link href="/products" className="font-bold uppercase underline">← Continue shopping</Link>
                <button onClick={clearCart} className="underline">Clear cart</button>
              </div>
            </div>

            <aside className="arch-top relative h-fit overflow-hidden rounded-xl bg-white/80 p-6 pt-10 shadow-sm">
              <h2 className="text-sm font-extrabold uppercase tracking-wide">Order Summary</h2>
              <div className="mt-5 flex gap-2">
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code (PUJO10)" className="min-w-0 flex-1 border border-neutral-300 bg-white px-3 py-2.5 text-xs outline-none focus:border-ink" />
                <button onClick={apply} className="bg-ink px-4 text-[11px] font-bold uppercase text-lime transition hover:brightness-125">Apply</button>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
                {applied && <div className="flex justify-between text-green-700"><dt>Discount (10%)</dt><dd>−${discount.toFixed(2)}</dd></div>}
                <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
                <div className="flex justify-between border-t pt-4 text-base font-extrabold"><dt>Total</dt><dd>${total.toFixed(2)}</dd></div>
              </dl>
              {shipping > 0 && <p className="mt-3 text-[11px] text-neutral-500">Add ${(75 - (subtotal - discount)).toFixed(2)} more for free shipping.</p>}
              <button onClick={() => { setBurst((b) => b + 1); notify("Checkout is a demo"); }} className="relative mt-6 w-full bg-ink py-4 text-xs font-bold uppercase tracking-wider text-lime transition hover:brightness-125">Checkout 🪔</button>
            </aside>
          </div>
        )}
      </section>
    </PageShell>
  );
}
