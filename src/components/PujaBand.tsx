import { Mandala } from "./Motif";
import { PandalRow } from "./Skyline";
import { Lantern } from "./Decor";
import { Joba, Dhak } from "./PujaIcons";

const items = ["Free Pujo gift box over $75", "Fresh Pujo drops every day", "আগমনী", "Free delivery before Pujo", "Gift wrap on us", "ঢাকের তালে"];

export default function PujaBand() {
  return (
    <section className="sparkling relative mt-10 overflow-hidden bg-lime text-ink">
      <div className="nightglow opacity-40 mix-blend-overlay" aria-hidden />
      {/* alpana (rice-paste) pattern texture */}
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%235a0f1a' stroke-opacity='.10' stroke-width='1'%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(0 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(45 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(90 32 32)'/%3E%3Cellipse cx='32' cy='19.84' rx='4.8' ry='10.88' transform='rotate(135 32 32)'/%3E%3Ccircle cx='32' cy='32' r='3.52'/%3E%3Ccircle cx='0' cy='0' r='8.96'/%3E%3Ccircle cx='64' cy='0' r='8.96'/%3E%3Ccircle cx='0' cy='64' r='8.96'/%3E%3Ccircle cx='64' cy='64' r='8.96'/%3E%3C/g%3E%3C/svg%3E\")" }} />
      <PandalRow className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full text-[#5a0f1a] opacity-[.16]" />
      <div className="pointer-events-none absolute -right-6 -top-10 sm:right-24" aria-hidden="true">
        <div className="bobble"><Mandala id="band-halo" gradient={false} className="h-56 w-56 rotate-12 text-[#c1121f]/25 sm:h-72 sm:w-72" /></div>
      </div>
      {/* hanging Pujo lamps in the gutters */}
      <div className="pointer-events-none absolute left-[2.5%] top-0 hidden xl:block" aria-hidden="true"><Lantern id="eb1" color="#e03a3e" len={10} className="swing" /></div>
      <div className="pointer-events-none absolute right-[2.5%] top-0 hidden xl:block" aria-hidden="true"><Lantern id="eb3" color="#f08a24" len={24} className="swing [animation-delay:-2.1s]" /></div>

      <Dhak className="pointer-events-none absolute bottom-2 left-[40%] hidden w-24 opacity-90 xl:block" />
      <div className="relative z-[2] mx-auto flex max-w-page items-center justify-between gap-8 px-4 py-14 sm:px-6">
        <h2 className="shrink-0 leading-[1.05]"><span className="font-script text-5xl text-[#b3202c] sm:text-7xl">শুভ শারদীয়া</span><br /><span className="font-display text-3xl font-bold sm:text-5xl">Subho Pujo.</span></h2>

        {/* sliding greetings fill the middle */}
        <div className="puja-fade hidden min-w-0 flex-1 overflow-hidden lg:block" aria-hidden="true">
          <div className="marquee-track" style={{ animationDuration: "28s" }}>
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {items.map((t) => (
                  <span key={t + k} className="flex items-center whitespace-nowrap font-display text-xl font-bold tracking-wide text-[#1c0508]/80">
                    {t}<Joba className="mx-6 h-5 w-5 shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="shrink-0 font-display text-4xl font-bold sm:text-6xl">২০২৭</p>
      </div>
    </section>
  );
}
