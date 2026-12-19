// Snow overhang hanging from the top edge of a dark section.
export default function SnowDrift({ fill = "#dbe9ee" }: { fill?: string }) {
  return (
    <svg className="pointer-events-none absolute left-0 top-0 z-10 h-[46px] w-full" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,0 H1440 V26 C1340,58 1260,8 1140,34 C1020,60 940,14 820,38 C700,62 620,12 500,36 C380,60 300,16 180,38 C100,52 50,30 0,40 Z" fill={fill} />
      <path d="M0,40 C50,30 100,52 180,38 C300,16 380,60 500,36 C620,12 700,62 820,38 C940,14 1020,60 1140,34 C1260,8 1340,58 1440,26" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="3" />
    </svg>
  );
}
