import Link from "next/link";
import Logo from "./Logo";
import LalPar from "./LalPar";
import KashPhool from "./KashPhool";
import { Kalash, Shankha } from "./PujaIcons";
import Skyline from "./Skyline";
import { Mandala } from "./Motif";
import { Lantern } from "./Decor";
import { FacebookIcon, InstagramIcon, TiktokIcon, YoutubeIcon } from "./Icons";

const cols = [
  { h: "Shop", l: ["New In", "Men", "Women", "Kids", "Brands", "Sale"], href: { "New In": "/products?tag=new", Men: "/products?category=men", Women: "/products?category=women", Kids: "/products?category=kids", Brands: "/products", Sale: "/products?tag=sale" } as Record<string, string> },
  { h: "Help", l: ["Help & FAQ", "Shipping & Delivery", "Returns & Exchanges", "Size Guide", "Track Order"] },
  { h: "Company", l: ["About Us", "Careers", "Sustainability", "Store Locator", "Contact Us"] },
];

const pay = [
  { n: "VISA", c: "text-[#1a3fa6]" },
  { n: "Mastercard", c: "text-[#eb001b]" },
  { n: "PayPal", c: "text-[#1a3fa6] italic" },
  { n: "Apple Pay", c: "text-ink" },
  { n: "Klarna", c: "text-ink" },
];

const LETTERS = "PULACE".split("");

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#3a0a12] pt-6 text-white">
      <div className="nightglow opacity-60" aria-hidden />
      <LalPar className="!absolute left-0 top-0" />
      <div className="relative mx-auto grid max-w-page grid-cols-3 gap-x-4 gap-y-8 px-4 pb-10 pt-16 sm:px-6 md:gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
        <div className="col-span-3 md:col-span-1">
          <Logo light />
          <p className="mt-4 text-[11px] leading-relaxed text-neutral-300">Premium sneakers.<br />Authentic style.<br />For every Pujo step you take.</p>
          <p className="mt-3 font-script text-lg leading-tight text-[#f6d98a]">পূজার প্রতিটি পদক্ষেপে</p>
          <div className="mt-4 flex items-end gap-4 opacity-90"><Kalash className="h-16 w-auto" /><Shankha className="h-10 w-auto" /></div>
          <div className="mt-5 flex gap-4">
            {[InstagramIcon, TiktokIcon, YoutubeIcon, FacebookIcon].map((I, k) => (
              <a key={k} href="#" aria-label="Social link" className="transition hover:text-lime"><I /></a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider">{c.h}</h4>
            <ul className="mt-3 space-y-2">
              {c.l.map((x) => (
                <li key={x}><Link href={("href" in c && c.href ? c.href[x] : undefined) ?? "/"} className="text-[11px] text-neutral-300 transition hover:text-white">{x}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-3 md:col-span-1">
          <h4 className="text-[10px] font-extrabold uppercase tracking-wider">We Accept</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {pay.map((p) => (
              <span key={p.n} className={`rounded bg-white px-2 py-1 text-[10px] font-extrabold ${p.c}`}>{p.n}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-[1] mb-2 flex items-center justify-center gap-4 px-4" aria-hidden="true">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#f2a922]/70 sm:w-32" />
        <span className="puja-greet text-center font-script text-xl tracking-wide text-[#f6d98a] sm:text-2xl">✦ শুভ শারদীয়া · Subho Pujo ✦</span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#f2a922]/70 sm:w-32" />
      </div>

      <div className="puja-wordmark sparkling relative z-[1] mx-auto mb-3 mt-16 w-full max-w-[1100px] px-2">
        {/* scene behind the letters: big glowing halo, pandal skyline, hanging Pujo lamps */}
        <Mandala id="ft-halo" className="halo-glow pointer-events-none absolute -right-6 -top-10 h-[70%] w-auto rotate-12 opacity-25" />
        <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full opacity-[.14]" />
        <KashPhool seed={7} stalks={8} className="pointer-events-none absolute -left-2 bottom-0 hidden h-[60%] w-auto opacity-40 sm:block" />
        <KashPhool seed={13} stalks={8} className="pointer-events-none absolute -right-2 bottom-0 hidden h-[60%] w-auto opacity-40 sm:block" />
        <div className="pointer-events-none absolute -top-12 inset-x-0 hidden h-px bg-gradient-to-r from-transparent via-[#f2a922]/60 to-transparent sm:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-12 left-[1%] hidden sm:block" aria-hidden="true"><Lantern id="ft1" color="#e03a3e" len={8} className="swing origin-top scale-[.8]" /></div>
        <div className="pointer-events-none absolute -top-12 right-[1%] hidden sm:block" aria-hidden="true"><Lantern id="ft2" color="#ff9d2e" len={26} className="swing origin-top scale-[.8] [animation-delay:-1.6s]" /></div>

        <div role="img" aria-label="PULACE" className="relative flex select-none justify-center font-display font-bold uppercase leading-[0.9] tracking-[0.02em]" style={{ fontSize: "clamp(3.4rem, 16vw, 12rem)" }}>
          {LETTERS.map((l, i) => (
            <span key={i} aria-hidden className="sw-letter gold-text relative" style={{ ["--i" as string]: i }}>
              {l}
              {/* the "U" wears a little golden halo + dot finial */}
              {i === 1 && (
                <span className="pointer-events-none absolute -top-[0.13em] left-1/2 flex -translate-x-1/2 items-end gap-[0.04em]" style={{ WebkitTextStroke: 0 }}>
                  <Mandala id="ft-u" className="bobble h-[0.17em] w-[0.17em]" />
                  <span className="puja-dot mb-[0.05em] !h-[0.05em] !w-[0.05em]" />
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-[10px] uppercase tracking-wider text-neutral-400">
        © 2026 PuLace Sneakers. All rights reserved.
      </p>
    </footer>
  );
}
