import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { Kalash, Padma, Joba, Dhunuchi, Shankha } from "./PujaIcons";
import { PUJA_DATE } from "@/lib/puja";

const BN_D = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BN_M = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const EN_M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const bnNum = (n: number) => String(n).replace(/\d/g, (d) => BN_D[Number(d)]);

// Day-by-day Sharodotsab: each tithi gets its ritual, its icon and a sneaker pick.
const days = [
  { bn: "ষষ্ঠী", en: "Shashthi", ritual: "বোধন · Bodhon", pick: "Shashthi Sale — up to 30% off", href: "/products?tag=sale", Icon: Kalash },
  { bn: "সপ্তমী", en: "Saptami", ritual: "নবপত্রিকা · Nabapatrika", pick: "Pandal-hopping comfort pairs", href: "/products?tag=best", Icon: Padma },
  { bn: "অষ্টমী", en: "Ashtami", ritual: "অঞ্জলি · Anjali", pick: "Ashtami whites for Anjali", href: "/products?tag=new", Icon: Joba },
  { bn: "নবমী", en: "Navami", ritual: "ধুনুচি নাচ · Dhunuchi Naach", pick: "Dhunuchi-dance runners", href: "/products?tag=best", Icon: Dhunuchi },
  { bn: "দশমী", en: "Dashami", ritual: "সিঁদুর খেলা · Sindoor Khela", pick: "Gift-boxed pairs for family", href: "/products?tag=new", Icon: Shankha },
];

export default function PujoDays() {
  return (
    <section id="pujo-days" className="mx-auto max-w-page scroll-mt-24 px-4 pt-14 sm:px-6">
      <div className="mb-7 text-center">
        <SectionTitle bn="পূজার পাঁচ দিন" align="center">Five Days of Pujo</SectionTitle>
        <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-600">From Bodhon to Bisarjan — a fresh pair for every tithi of Sharodotsab.</p>
      </div>
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible">
        {days.map(({ bn, en, ritual, pick, href, Icon }, i) => {
          const d = new Date(PUJA_DATE.getFullYear(), PUJA_DATE.getMonth(), PUJA_DATE.getDate() + i);
          return (
            <Link key={en} href={href} className="group relative w-[240px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 border-[#d79a2b] bg-gradient-to-b from-white to-[#fcefe0] pb-5 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_34px_rgba(179,32,44,.22)] lg:w-auto">
              <div aria-hidden="true" className="lal-par-thin" />
              <p className="mt-3 inline-block rounded-full bg-[#b3202c] px-3 py-0.5 text-[10px] font-bold tracking-wider text-[#fff4d0]">{bnNum(d.getDate())} {BN_M[d.getMonth()]} · {d.getDate()} {EN_M[d.getMonth()]}</p>
              <div className="relative mx-auto mt-3 flex h-28 w-28 items-center justify-center">
                <svg className="spin-slow absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="47" fill="#fdf3e6" stroke="#d79a2b" strokeWidth="1.4" strokeDasharray="2 4" />
                  {Array.from({ length: 12 }, (_, k) => <ellipse key={k} cx="50" cy="10" rx="2.6" ry="5.4" transform={`rotate(${k * 30} 50 50)`} fill="#b3202c" fillOpacity=".28" />)}
                </svg>
                <Icon className="relative h-[68px] w-[68px] transition duration-300 group-hover:scale-110" />
              </div>
              <h3 className="mt-3 font-script text-3xl leading-none text-[#b3202c]">{bn}</h3>
              <p className="mt-1 font-display text-sm font-bold tracking-wide">{en}</p>
              <p className="mt-1 font-script text-[17px] leading-snug text-[#8c1426]/85">{ritual}</p>
              <p className="mx-3 mt-3 border-t border-dashed border-[#d79a2b]/70 pt-3 text-[11px] font-semibold uppercase tracking-wide text-neutral-700">{pick}</p>
              <span className="mt-2 inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#b3202c] group-hover:underline">Shop now →</span>
            </Link>
          );
        })}
      </div>
      <p className="mt-3 text-center text-[11px] text-neutral-500">Dates follow the expected panjika and may shift by a day.</p>
    </section>
  );
}
