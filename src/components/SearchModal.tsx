"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CloseIcon, SearchIcon } from "./Icons";
import Img from "./Img";
import { products, type Product } from "@/lib/products";
import { Mandala } from "./Motif";
import Skyline from "./Skyline";

const LATTICE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23f6d98a' stroke-opacity='.09' stroke-width='1'%3E%3Cellipse cx='24' cy='14.88' rx='3.6' ry='8.16' transform='rotate(0 24 24)'/%3E%3Cellipse cx='24' cy='14.88' rx='3.6' ry='8.16' transform='rotate(45 24 24)'/%3E%3Cellipse cx='24' cy='14.88' rx='3.6' ry='8.16' transform='rotate(90 24 24)'/%3E%3Cellipse cx='24' cy='14.88' rx='3.6' ry='8.16' transform='rotate(135 24 24)'/%3E%3Ccircle cx='24' cy='24' r='2.64'/%3E%3Ccircle cx='0' cy='0' r='6.72'/%3E%3Ccircle cx='48' cy='0' r='6.72'/%3E%3Ccircle cx='0' cy='48' r='6.72'/%3E%3Ccircle cx='48' cy='48' r='6.72'/%3E%3C/g%3E%3C/svg%3E\")";

const Divider = () => (
  <div className="flex items-center gap-3 px-5 py-1" aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#f2a922]/60" />
    <span className="h-2 w-2 rotate-45 bg-[#f2a922] shadow-[0_0_8px_rgba(246,217,138,.8)]" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#f2a922]/60" />
  </div>
);

const POPULAR = ["Nike", "Jordan", "Running", "Kids", "Sale", "Adidas"];

const haystack = (p: Product) => `${p.name} ${p.brand} ${p.categories.join(" ")} ${p.tags.join(" ")}`.toLowerCase();

function search(q: string): Product[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products
    .filter((p) => { const h = haystack(p); return terms.every((t) => h.includes(t)); })
    .sort((a, b) => {
      const sa = a.name.toLowerCase().startsWith(terms[0]) ? 0 : a.brand.toLowerCase().startsWith(terms[0]) ? 1 : 2;
      const sb = b.name.toLowerCase().startsWith(terms[0]) ? 0 : b.brand.toLowerCase().startsWith(terms[0]) ? 1 : 2;
      return sa - sb;
    });
}

// bold the matching part of the product name
function Highlight({ text, q }: { text: string; q: string }) {
  const terms = q.split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "ig"));
  return <>{parts.map((s, i) => (i % 2 ? <mark key={i} className="rounded bg-[#f2a922]/40 px-0.5 text-inherit">{s}</mark> : s))}</>;
}

export default function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => search(q.trim()), [q]);
  const shown = results.slice(0, 6);
  const trending = useMemo(() => products.filter((p) => p.tags.includes("best")).slice(0, 4), []);

  useEffect(() => {
    if (!open) return;
    setQ(""); setActive(-1);
    const t = setTimeout(() => input.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => { setActive(-1); }, [q]);

  const go = (href: string) => { onClose(); router.push(href); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (active >= 0 && shown[active]) return go(`/products/${shown[active].id}`);
    const term = q.trim();
    if (term) go(`/products?q=${encodeURIComponent(term)}`);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown" && shown.length) { e.preventDefault(); setActive((a) => (a + 1) % shown.length); }
    else if (e.key === "ArrowUp" && shown.length) { e.preventDefault(); setActive((a) => (a <= 0 ? shown.length - 1 : a - 1)); }
  };

  if (!open) return null;
  const term = q.trim();

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[9vh] sm:px-6" role="dialog" aria-modal="true" aria-label="Search products" onKeyDown={onKey}>
      <div onClick={onClose} className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(242,169,34,.18),transparent_70%),#150406]/85 backdrop-blur-md"><div className="starfield" aria-hidden /></div>
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-b from-[#8c1426] via-[#4a0e17] to-[#2f0a10] text-white shadow-[0_30px_90px_rgba(0,0,0,.7),0_0_80px_rgba(242,169,34,.28)] ring-2 ring-[#f2a922]/80">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: LATTICE }} aria-hidden="true" />
        <div className="pointer-events-none absolute inset-[6px] rounded-[20px] border border-[#f2a922]/30" aria-hidden="true" />
        <Mandala id="srch-halo" className="halo-glow pointer-events-none absolute -right-10 top-14 h-36 w-36 opacity-[.18]" />
        <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-[.16]" />
        <div className="relative">
        <form onSubmit={submit} role="search" className="flex items-center gap-3 px-6">
          <span className="text-[#f2a922]"><SearchIcon width={20} height={20} /></span>
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sneakers, brands, categories…"
            aria-label="Search products"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-5 text-base text-white outline-none placeholder:text-[#fde3c8]/55"
          />
          {q && <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} className="text-xs font-semibold text-[#f6d98a]/80 hover:text-[#f6d98a]">Clear</button>}
          <button type="button" onClick={onClose} aria-label="Close search" className="rounded-full border border-[#f2a922]/50 p-1.5 text-[#f6d98a] transition hover:bg-[#f2a922] hover:text-[#1c0508]"><CloseIcon width={18} height={18} /></button>
        </form>
        <Divider />

        <div className="max-h-[62vh] overflow-y-auto p-3">
          {!term && (
            <>
              <p className="px-2 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.2em] text-[#f2a922]">✦ Popular this Pujo</p>
              <div className="flex flex-wrap gap-2 px-2 pb-4">
                {POPULAR.map((w) => (
                  <button key={w} onClick={() => setQ(w)} className="rounded-full border border-[#f2a922]/60 bg-black/20 px-4 py-1.5 text-xs font-semibold text-[#fde3c8] transition hover:border-[#f2a922] hover:bg-[#f2a922] hover:text-[#1c0508]">{w}</button>
                ))}
              </div>
              <p className="px-2 pb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f2a922]">✦ Trending now</p>
              <ul>{trending.map((p) => <Row key={p.id} p={p} q="" on={false} onPick={() => go(`/products/${p.id}`)} />)}</ul>
            </>
          )}

          {term && shown.length > 0 && (
            <ul role="listbox" aria-label="Suggestions">
              {shown.map((p, i) => <Row key={p.id} p={p} q={term} on={i === active} onHover={() => setActive(i)} onPick={() => go(`/products/${p.id}`)} />)}
            </ul>
          )}

          {term && shown.length === 0 && (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-xl font-bold uppercase text-[#f6d98a]">No match for “{term}”</p>
              <p className="mt-1 text-sm text-[#fde3c8]/70">Try a brand like Nike or a type like running.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {POPULAR.slice(0, 4).map((w) => <button key={w} onClick={() => setQ(w)} className="rounded-full border border-[#f2a922]/60 bg-black/20 px-4 py-1.5 text-xs font-semibold text-[#fde3c8] transition hover:bg-[#f2a922] hover:text-[#1c0508]">{w}</button>)}
              </div>
            </div>
          )}
        </div>

        {term && results.length > 0 && (
          <Link href={`/products?q=${encodeURIComponent(term)}`} onClick={onClose} className="flex items-center justify-between border-t border-[#f2a922]/40 bg-[#f2a922]/10 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#f6d98a] transition hover:bg-[#f2a922] hover:text-[#1c0508]">
            <span>See all {results.length} result{results.length > 1 ? "s" : ""} for “{term}”</span><span aria-hidden>→</span>
          </Link>
        )}
        </div>
      </div>
    </div>
  );
}

function Row({ p, q, on, onHover, onPick }: { p: Product; q: string; on: boolean; onHover?: () => void; onPick: () => void }) {
  return (
    <li role="option" aria-selected={on}>
      <button onClick={onPick} onMouseEnter={onHover} className={`flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition ${on ? "bg-[#f2a922]/15 ring-1 ring-[#f2a922]/70" : "hover:bg-white/[.07]"}`}>
        <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-[#f2a922]/50">
          <Img src={p.img} alt={p.name} className="h-full w-full object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold"><Highlight text={p.name} q={q} /></span>
          <span className="block truncate text-xs capitalize text-[#fde3c8]/60">{p.brand} · {p.categories.join(", ")}</span>
        </span>
        <span className="shrink-0 text-right">
          <span className="block text-sm font-bold text-[#f6d98a]">${p.price}</span>
          {p.oldPrice && <span className="block text-[11px] text-[#fde3c8]/50 line-through">${p.oldPrice}</span>}
        </span>
      </button>
    </li>
  );
}
