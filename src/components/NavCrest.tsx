// Ornaments for the header pill: thin inner gold line, diamond finials at both ends and two
// hanging brass prodip swinging on gold chains below the pill.
import { Lantern } from "./Decor";

export default function NavCrest() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-[4px] rounded-full border border-[#f2a922]/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[#fff4d0] bg-[#f2a922] shadow-[0_0_10px_rgba(246,217,138,.8)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[#fff4d0] bg-[#f2a922] shadow-[0_0_10px_rgba(246,217,138,.8)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-10 top-full z-10 -mt-px hidden xl:block"><Lantern id="nv1" color="#e8782a" len={30} className="swing h-auto w-10" /></div>
      <div aria-hidden="true" className="pointer-events-none absolute right-10 top-full z-10 -mt-px hidden xl:block"><Lantern id="nv2" color="#c1272d" len={48} className="swing h-auto w-10 [animation-delay:-1.4s]" /></div>
    </>
  );
}
