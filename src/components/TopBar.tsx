import { TruckIcon } from "./Icons";

export default function TopBar() {
  return (
    <div className="bg-ink text-[11px] font-medium uppercase tracking-wide text-white">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <span className="hidden items-center gap-2 md:flex">
          <TruckIcon width={18} height={18} /> 🌙 Free Eid shipping over $75
        </span>
        <span className="mx-auto text-center md:mx-0">
          Eid Sale: 10% off | Code: <b className="text-lime">EID10</b>
        </span>
        <span className="hidden items-center gap-6 md:flex">
          <a href="#help" className="hover:text-lime">Help &amp; FAQ</a>
          <a href="#help" className="hover:text-lime">Track Order</a>
        </span>
      </div>
    </div>
  );
}
