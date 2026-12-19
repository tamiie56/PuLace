"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import NavCrest from "./NavCrest";
import SearchModal from "./SearchModal";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { useStore } from "@/lib/store";

const links = [
  { label: "New In", href: "/products?tag=new" },
  { label: "Men", href: "/products?category=men" },
  { label: "Women", href: "/products?category=women" },
  { label: "Kids", href: "/products?category=kids" },
  { label: "Brands", href: "/products" },
  { label: "Releases", href: "/products?tag=new" },
  { label: "Sale", href: "/products?tag=sale" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlist, user, setDrawerOpen } = useStore();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 h-0 text-white">
      <div className="relative mx-auto max-w-page px-3 pt-5 sm:px-5">
      <div className={`nav-pill nav-puja relative flex h-[60px] items-center justify-between gap-4 rounded-full px-6 lg:h-[64px]`}>
        <NavCrest />
        <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <MenuIcon />
        </button>
        <div className="max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2"><Logo light compact /></div>

        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="nav-link text-[12px] text-[#fde3c8] font-semibold uppercase tracking-wider">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          {/* search bar (desktop): opens the search popup */}
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Open search" className={`hidden w-52 items-center overflow-hidden rounded-full border text-left transition hover:border-[#f2a922] border-[#f2a922]/50 bg-black/25 lg:flex xl:w-72`}>
            <span className={`min-w-0 flex-1 py-2.5 pl-5 pr-3 text-xs text-[#fde3c8]/70`}>Search sneakers…</span>
            <span className={`flex items-center self-stretch border-l border-[#f2a922]/50 bg-[#f2a922] px-4 text-[#1c0508]`}><SearchIcon width={18} height={18} /></span>
          </button>
          <button aria-label="Search" className="lg:hidden" onClick={() => setSearchOpen(true)}><SearchIcon width={22} height={22} /></button>

          <Link href="/login" aria-label={user ? `Account (${user.name})` : "Login"} className="relative hidden sm:block">
            <UserIcon width={22} height={22} />
            {user && <span className="absolute -right-1 -top-1 z-20 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-[#5a0f1a]" />}
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="relative hidden sm:block">
            <HeartIcon width={22} height={22} filled={wishlist.length > 0} />
            {wishlist.length > 0 && (
              <span className="absolute -right-2 -top-2 z-20 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f2a922] px-1 text-[10px] font-bold text-[#1c0508]">{wishlist.length}</span>
            )}
          </Link>
          <button aria-label="Cart" className="relative" onClick={() => setDrawerOpen(true)}>
            <BagIcon width={22} height={22} />
            <span className="absolute -right-2 -top-2 z-20 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f2a922] px-1 text-[10px] font-bold text-[#1c0508]">{cartCount}</span>
          </button>
        </div>
      </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile menu popup */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-5 lg:hidden ${open ? "" : "pointer-events-none"}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <div className={`relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#f2a922]/60 bg-[linear-gradient(160deg,#8c1426_0%,#2f0a10_100%)] p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,.55)] transition-all duration-300 ${open ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
          <div className="mb-5 flex items-center justify-between">
            <Logo light compact />
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f2a922]/60 text-[#f6d98a]"><CloseIcon /></button>
          </div>
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f2a922]">Shop by category</p>
          <nav className="grid grid-cols-2 gap-3">
            {links.map((l) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-xl border border-[#f2a922]/30 bg-white/5 px-4 py-3.5 text-[13px] font-semibold uppercase tracking-wider text-[#fde3c8] transition hover:border-[#f2a922] hover:bg-[#f2a922] hover:text-[#1c0508]">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex justify-between gap-3 border-t border-white/10 pt-4 text-[11px] font-semibold uppercase tracking-wider text-[#f6d98a]">
            <Link href="/login" onClick={() => setOpen(false)}>{user ? "Account" : "Login"}</Link>
            <Link href="/wishlist" onClick={() => setOpen(false)}>Wishlist ({wishlist.length})</Link>
            <Link href="/cart" onClick={() => setOpen(false)}>Cart ({cartCount})</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
