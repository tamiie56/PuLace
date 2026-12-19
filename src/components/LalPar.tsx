// Lal-par (red-border) saree strip used as a section divider.
export default function LalPar({ thin = false, className = "" }: { thin?: boolean; className?: string }) {
  return <div aria-hidden="true" className={`${thin ? "lal-par-thin" : "lal-par"} ${className}`} />;
}
