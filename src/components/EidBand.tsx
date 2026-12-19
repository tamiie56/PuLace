import { CrescentMoon } from "./CrescentMoon";
import { Lantern } from "./Decor";

const items = ["Free Eidi gift box over $75", "Fresh Eid drops every day", "ঈদ মোবারক", "Free delivery before Eid", "Gift wrap on us"];

// Soft mosque silhouette along the bottom of the band (domes + minarets).
function Mosques() {
  const dome = (cx: number, r: number, base: number) => `M${cx - r},${base} C${cx - r},${base - r * 1.1} ${cx - r * 0.35},${base - r * 1.25} ${cx},${base - r * 1.7} C${cx + r * 0.35},${base - r * 1.25} ${cx + r},${base - r * 1.1} ${cx + r},${base} Z`;
  const minaret = (x: number, top: number) => `M${x - 7},120 V${top + 22} L${x},${top} L${x + 7},${top + 22} V120 Z`;
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full text-[#0b3b2b] opacity-[.16]" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="100" width="1600" height="20" />
        <path d={dome(260, 46, 100)} /><path d={minaret(190, 20)} /><path d={minaret(330, 34)} />
        <path d={dome(800, 80, 100)} /><path d={dome(690, 34, 100)} /><path d={dome(910, 34, 100)} />
        <path d={minaret(600, 10)} /><path d={minaret(1000, 10)} />
        <path d={dome(1340, 46, 100)} /><path d={minaret(1270, 28)} /><path d={minaret(1410, 18)} />
      </g>
    </svg>
  );
}

export default function EidBand() {
  return (
    <section className="sparkling relative mt-10 overflow-hidden bg-lime text-ink">
      <div className="nightglow opacity-40 mix-blend-overlay" aria-hidden />
      {/* arabesque lattice texture */}
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%230b3b2b' stroke-opacity='.10' stroke-width='1'%3E%3Ccircle cx='0' cy='0' r='32'/%3E%3Ccircle cx='64' cy='0' r='32'/%3E%3Ccircle cx='0' cy='64' r='32'/%3E%3Ccircle cx='64' cy='64' r='32'/%3E%3Ccircle cx='32' cy='32' r='32'/%3E%3C/g%3E%3C/svg%3E\")" }} />
      <Mosques />
      <div className="pointer-events-none absolute -right-6 -top-10 sm:right-24" aria-hidden="true">
        <div className="bobble"><CrescentMoon id="band-moon" gradient={false} className="h-56 w-56 rotate-12 text-[#0f7a55]/25 sm:h-72 sm:w-72" /></div>
      </div>
      {/* hanging fanoos in the gutters */}
      <div className="pointer-events-none absolute left-[2.5%] top-0 hidden xl:block" aria-hidden="true"><Lantern id="eb1" color="#0f9f6e" len={10} className="swing" /></div>
      <div className="pointer-events-none absolute right-[2.5%] top-0 hidden xl:block" aria-hidden="true"><Lantern id="eb3" color="#14b8a6" len={24} className="swing [animation-delay:-2.1s]" /></div>

      <div className="relative z-[2] mx-auto flex max-w-page items-center justify-between gap-8 px-4 py-14 sm:px-6">
        <h2 className="shrink-0 font-display text-4xl font-bold leading-[1.05] sm:text-6xl">Eid Mubarak.<br /><span className="font-bn font-bold">ঈদ মোবারক।</span></h2>

        {/* sliding greetings fill the middle */}
        <div className="eid-fade hidden min-w-0 flex-1 overflow-hidden lg:block" aria-hidden="true">
          <div className="marquee-track" style={{ animationDuration: "28s" }}>
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {items.map((t) => (
                  <span key={t + k} className="flex items-center whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide text-[#07130e]/80">
                    {t}<span className="mx-6 inline-block h-2.5 w-2.5 rotate-45 bg-[#0f7a55]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="shrink-0 font-display text-4xl font-bold sm:text-6xl">2027</p>
      </div>
    </section>
  );
}
