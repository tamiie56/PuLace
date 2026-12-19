"use client";
import Link from "next/link";
import Img from "./Img";
import { heatImg, clubImg } from "@/lib/images";
import { useStore } from "@/lib/store";
import { CornerOrnament, Sticker } from "./Decor";
import { Dhak, Shankha } from "./PujaIcons";

export default function Promos() {
  const { notify } = useStore();
  return (
    <section className="mx-auto grid max-w-page gap-4 px-4 pt-10 sm:px-6 lg:grid-cols-2">
      <div className="gold-cap sparkling relative min-h-[260px] overflow-hidden rounded-md bg-ink text-white">
        <Img src={heatImg} alt="Limited drops" className="absolute inset-0 h-full w-full object-cover opacity-70 md:object-right" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c0508] via-[#1c0508]/80 to-transparent" />
        <CornerOrnament className="absolute right-0 top-[22px] z-[4]" />
        <Dhak className="absolute bottom-3 right-6 z-[3] hidden w-32 sm:block" />
        <span className="twinkle gold" style={{ left: "46%", top: "28%" }} aria-hidden />
        <span className="twinkle" style={{ left: "62%", top: "64%", animationDelay: ".8s" }} aria-hidden />
        <span className="twinkle gold" style={{ left: "30%", top: "82%", animationDelay: "1.6s" }} aria-hidden />
        <div className="relative flex h-full min-h-[260px] flex-col justify-center p-6 sm:p-10">
          <h3 className="font-display text-4xl font-bold leading-[1.1] sm:text-5xl">Pujo Day<br /><span className="text-lime">Specials </span><span className="wiggle">🎁</span></h3>
          <p className="mt-4 text-xs leading-relaxed">Pujo gifts they’ll actually wear.<br />Free Pujo gift box over $75.</p>
          <Link href="/products?tag=new" className="mt-5 w-fit border border-white px-6 py-3 text-[11px] font-bold uppercase tracking-wider transition hover:bg-white hover:text-ink">Shop Pujo Gifts</Link>
        </div>
      </div>

      <div className="gold-cap confetti relative min-h-[260px] overflow-hidden rounded-md bg-[#fbe3c8]">
        <p aria-hidden className="pointer-events-none absolute -bottom-6 left-4 select-none font-display text-[130px] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(10,18,24,.10)]">2027</p>
        <div className="absolute right-4 top-9 z-[2] hidden md:block"><Sticker className="bobble" /></div>
        <Shankha className="absolute bottom-4 left-4 z-[2] hidden w-14 -rotate-12 md:block" />
        <Img src={clubImg} alt="Join PuLace Club" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-50 md:w-1/2 md:opacity-100" />
        <div className="relative flex h-full min-h-[260px] flex-col justify-center p-6 sm:p-10 md:max-w-[60%]">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-700"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" /></span>Join PuLace Club · Offer ends on Dashami</p>
          <h3 className="mt-3 font-display text-3xl font-bold leading-[1.15] sm:text-4xl">Pujo Rewards.<br />Early Access.<br />Pujo Drops.</h3>
          <button onClick={() => { notify("Welcome to PuLace Club!"); document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-5 w-fit bg-ink px-7 py-3 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800">
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}
