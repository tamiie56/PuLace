"use client";
import Link from "next/link";
import Img from "./Img";
import PandalArt from "./PandalArt";
import LanternString from "./LanternString";
import { CloseIcon } from "./Icons";
import { useStore } from "@/lib/store";

export default function CartDrawer() {
  const { cart, subtotal, drawerOpen, setDrawerOpen, changeQty, removeFromCart, toast, notify } = useStore();

  return (
    <>
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded border border-[#f2a922]/40 bg-ink px-5 py-3 text-xs font-medium text-[#f2a922] shadow-lg">
          {toast}
        </div>
      )}
      <div className={`fixed inset-0 z-[60] ${drawerOpen ? "" : "pointer-events-none"}`}>
        <div onClick={() => setDrawerOpen(false)} className={`absolute inset-0 bg-[#0f0305]/70 transition-opacity ${drawerOpen ? "opacity-100" : "opacity-0"}`} />
        <aside className={`arch-top !absolute right-0 top-0 flex h-full w-full max-w-md flex-col sparkling border-l-2 border-[#f7b733]/60 bg-[radial-gradient(120%_50%_at_50%_0%,#1d7a52_0%,transparent_70%),linear-gradient(180deg,#125c40_0%,#0b3b2b_55%,#072419_100%)] text-white shadow-[-20px_0_60px_rgba(0,0,0,.45)] transition-transform duration-300 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="relative z-[4] flex items-center justify-between border-b border-white/15 px-5 pb-4 pt-[78px]">
            <LanternString className="pointer-events-none absolute inset-x-0 top-[34px] h-[34px] w-full" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-white">🪔 Your Pujo Cart ({cart.length})</h2>
            <button aria-label="Close cart" onClick={() => setDrawerOpen(false)} className="rounded-full p-1 text-white/80 transition hover:rotate-90 hover:text-[#f7b733]"><CloseIcon /></button>
          </div>
          <div className="relative z-[4] flex-1 overflow-y-auto px-5">
            {cart.length === 0 && <div className="flex flex-col items-center py-14 text-center"><PandalArt className="float-soft w-32" /><p className="mt-4 text-sm text-rose-100/80">Your cart is empty — fill it with fresh Pujo kicks.</p></div>}
            {cart.map((i) => (
              <div key={`${i.id}-${i.color}`} className="flex gap-4 border-b border-white/15 py-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white/90">
                  <Img src={i.img} alt={i.name} className="h-full w-full object-cover mix-blend-multiply" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold">{i.name}</p>
                  <p className="mt-1 flex items-center gap-2 text-[11px] text-rose-100/70">Color <span className="h-3 w-3 rounded-full border border-white/50" style={{ background: i.color }} /></p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center rounded border border-white/30">
                      <button className="px-2 py-1 text-sm" onClick={() => changeQty(i.id, i.color, -1)} aria-label="Decrease">−</button>
                      <span className="w-6 text-center text-xs">{i.qty}</span>
                      <button className="px-2 py-1 text-sm" onClick={() => changeQty(i.id, i.color, 1)} aria-label="Increase">+</button>
                    </div>
                    <button onClick={() => removeFromCart(i.id, i.color)} className="text-[11px] text-rose-100/70 underline hover:text-[#f7b733]">Remove</button>
                  </div>
                </div>
                <p className="text-xs font-bold text-[#f7b733]">${(i.price * i.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="relative z-[4] border-t border-[#f7b733]/30 bg-[#2a090e]/70 p-5">
            <div className="mb-1 flex justify-between text-sm font-bold"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <p className="mb-4 text-[11px] font-medium text-[#ffd9a0]">{subtotal >= 75 ? "You’ve unlocked free shipping!" : `Add $${(75 - subtotal).toFixed(2)} more for free shipping`}</p>
            <Link href="/cart" onClick={() => setDrawerOpen(false)} className="mb-2 block w-full rounded border border-[#f7b733]/70 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-[#f7b733] transition hover:bg-[#f7b733] hover:text-[#5a0f1a]">View Cart</Link>
            <button disabled={cart.length === 0} onClick={() => notify("Checkout is a demo")} className="w-full rounded bg-[#f2a922] py-3.5 text-xs font-bold uppercase tracking-wider text-[#2b0a0f] transition hover:bg-[#f3cf75] disabled:bg-white/10 disabled:text-white/40">Checkout</button>
          </div>
        </aside>
      </div>
    </>
  );
}
