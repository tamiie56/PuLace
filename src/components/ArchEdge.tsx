// Alpona-style (Bengali rice-paste motif) divider sitting on the top edge of a dark section.
export default function ArchEdge() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-10 h-[10px] w-full"
      style={{
        background:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='10' viewBox='0 0 24 10'%3E%3Cpath d='M0 .75H24' stroke='%23f2a922' stroke-width='1.5'/%3E%3Cpath d='M12 2.5L15.5 6L12 9.5L8.5 6Z' fill='%23f2a922'/%3E%3Ccircle cx='3' cy='6' r='1.1' fill='%23f2a922' fill-opacity='.75'/%3E%3Ccircle cx='21' cy='6' r='1.1' fill='%23f2a922' fill-opacity='.75'/%3E%3C/svg%3E\") repeat-x 0 0 / 24px 10px",
      }}
    />
  );
}
