import { HeadsetIcon, ReturnIcon, ShieldIcon, TruckIcon } from "./Icons";

const items = [
  { Icon: TruckIcon, t: "Free Shipping", d: "On orders over $75" },
  { Icon: ReturnIcon, t: "Easy Returns", d: "30-days hassle free returns" },
  { Icon: ShieldIcon, t: "Secure Payment", d: "100% secure checkout" },
  { Icon: HeadsetIcon, t: "Customer Support", d: "We’re here to help" },
];

export default function Features() {
  return (
    <section className="bg-[#f7f0dc]" id="help">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-y-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-neutral-300">
        {items.map(({ Icon, t, d }) => (
          <div key={t} className="flex items-center gap-4 lg:justify-center lg:px-4">
            <Icon width={34} height={34} strokeWidth={1.3} />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide">{t}</p>
              <p className="mt-0.5 text-[11px] text-neutral-600">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
