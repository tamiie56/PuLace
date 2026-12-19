// Thick grainy snow crust on top of the header pill. It is clipped to the pill's rounded
// silhouette (extended upward) so the snow wraps naturally round both ends.
export default function SnowCrown() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[4px] -top-[15px] z-10 h-[calc(100%+15px)] overflow-hidden rounded-full">
      <div
        className="h-[38px]"
        style={{ backgroundImage: "url(/img/snow-crust.webp)", backgroundRepeat: "repeat-x", backgroundSize: "auto 38px" }}
      />
    </div>
  );
}
