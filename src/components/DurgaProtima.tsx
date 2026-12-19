"use client";
import { useEffect, useState } from "react";

// Maa Durga protima. If a real photo of the idol is dropped in at /public/img/durga-protima.webp (or .jpg via PHOTO below) it is shown;
// otherwise a hand-shaded SVG sculpture (dashabhuja, mukut, chal, lion, Mahishasura) is used as the fallback.
const PHOTO = "/img/durga-protima.webp";

const SKIN = "#efc08a", LIGHT = "#fbe0b8", SHADE = "#c98f58", RED = "#c1121f", DEEP = "#7a0f1f", GOLD = "#f2a922", PALE = "#f6d98a", INK = "#2b0a0f";
const SL: [number, number] = [105, 126], SR: [number, number] = [135, 126];
const LEFT: [number, number][] = [[52, 40], [28, 76], [20, 112], [26, 148], [48, 180]];
const RIGHT: [number, number][] = [[188, 40], [212, 76], [220, 112], [214, 148], [192, 180]];

function Arm({ s, h, side, id }: { s: [number, number]; h: [number, number]; side: -1 | 1; id: string }) {
  const c: [number, number] = [(s[0] + h[0]) / 2 + side * 6, (s[1] + h[1]) / 2 - 10];
  const d = `M${s[0]},${s[1]} Q${c[0]},${c[1]} ${h[0]},${h[1]}`;
  // bangles near the wrist, perpendicular to the arm
  const t = 0.8, bx = (1 - t) * (1 - t) * s[0] + 2 * (1 - t) * t * c[0] + t * t * h[0], by = (1 - t) * (1 - t) * s[1] + 2 * (1 - t) * t * c[1] + t * t * h[1];
  const ang = Math.atan2(h[1] - c[1], h[0] - c[0]) + Math.PI / 2, dx = Math.cos(ang) * 4.6, dy = Math.sin(ang) * 4.6;
  return (
    <g>
      <path d={d} fill="none" stroke="#7a4a22" strokeOpacity=".35" strokeWidth="9" strokeLinecap="round" filter={`url(#${id}-soft)`} />
      <path d={d} fill="none" stroke={SHADE} strokeWidth="7.6" strokeLinecap="round" />
      <path d={d} fill="none" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      <path d={d} fill="none" stroke={LIGHT} strokeOpacity=".75" strokeWidth="1.8" strokeLinecap="round" transform="translate(-1 -1)" />
      <line x1={bx - dx} y1={by - dy} x2={bx + dx} y2={by + dy} stroke={`url(#${id}-gold)`} strokeWidth="2.6" strokeLinecap="round" />
      <line x1={bx - dx * 0.9 + 1.8} y1={by - dy * 0.9 + 1.8} x2={bx + dx * 0.9 + 1.8} y2={by + dy * 0.9 + 1.8} stroke={`url(#${id}-gold)`} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={h[0]} cy={h[1]} r="4.8" fill={`url(#${id}-skin)`} />
    </g>
  );
}

function Sculpture({ id }: { id: string }) {
  return (
    <svg className="h-full w-full" viewBox="0 0 240 300" aria-hidden="true" overflow="visible">
      <defs>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <filter id={`${id}-clay`} x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .3  0 0 0 0 .15  0 0 0 .22 0" result="g" /><feComposite in="g" in2="SourceGraphic" operator="in" result="gg" /><feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="gg" /></feMerge></filter>
        <radialGradient id={`${id}-chal`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff4d0" stopOpacity=".95" /><stop offset=".55" stopColor={GOLD} stopOpacity=".5" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-face`} cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#fdeccb" /><stop offset=".55" stopColor={SKIN} /><stop offset="1" stopColor="#b9814a" /></radialGradient>
        <radialGradient id={`${id}-skin`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor={LIGHT} /><stop offset="1" stopColor={SHADE} /></radialGradient>
        <linearGradient id={`${id}-saree`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a0f1f" /><stop offset=".35" stopColor="#d6283a" /><stop offset=".6" stopColor="#c1121f" /><stop offset="1" stopColor="#6a0c1a" /></linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6c8" /><stop offset=".35" stopColor="#f6c13a" /><stop offset=".7" stopColor="#c98a1a" /><stop offset="1" stopColor="#7a5210" /></linearGradient>
        <radialGradient id={`${id}-lion`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#f7c25c" /><stop offset="1" stopColor="#b8691a" /></radialGradient>
        <radialGradient id={`${id}-mane`} cx=".5" cy=".5" r=".6"><stop offset=".5" stopColor="#c8601c" /><stop offset="1" stopColor="#7a3410" /></radialGradient>
        <linearGradient id={`${id}-demon`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d8f58" /><stop offset="1" stopColor="#1d4a26" /></linearGradient>
      </defs>

      {/* chal */}
      <circle cx="120" cy="112" r="114" fill={`url(#${id}-chal)`} />
      <circle cx="120" cy="112" r="104" fill="none" stroke={PALE} strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
      {Array.from({ length: 28 }, (_, k) => { const a = (k * 2 * Math.PI) / 28, r1 = 84, r2 = k % 2 ? 98 : 106; return <line key={k} x1={120 + r1 * Math.cos(a)} y1={112 + r1 * Math.sin(a)} x2={120 + r2 * Math.cos(a)} y2={112 + r2 * Math.sin(a)} stroke={PALE} strokeWidth={k % 2 ? 1 : 1.8} strokeLinecap="round" opacity=".75" />; })}

      {/* pedestal */}
      <ellipse cx="120" cy="290" rx="110" ry="9" fill={DEEP} />
      <ellipse cx="120" cy="288" rx="110" ry="8" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, i) => { const x = 24 + i * 19.2; return <path key={i} d={`M${x},288 Q${x - 9},274 ${x},260 Q${x + 9},274 ${x},288 Z`} fill="#f9c6d2" stroke="#d9697c" strokeWidth=".7" />; })}

      {/* Mahishasura */}
      <g filter={`url(#${id}-clay)`}>
        <path d="M28,268 Q36,244 70,246 Q104,244 112,262 L108,272 H32 Z" fill={`url(#${id}-demon)`} />
        <circle cx="30" cy="255" r="12" fill={`url(#${id}-demon)`} />
        <path d="M22,247 Q6,232 16,216 M38,247 Q52,230 42,214" fill="none" stroke="#f1e3c0" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="26" cy="253" r="1.6" fill="#fff" /><circle cx="34" cy="253" r="1.6" fill="#fff" /><circle cx="26" cy="253" r=".8" fill={INK} /><circle cx="34" cy="253" r=".8" fill={INK} />
        <path d="M24,261 Q30,265 36,261" stroke={DEEP} strokeWidth="1.4" fill="none" />
        <path d="M30,262 q2,10 0,14" stroke="#b3202c" strokeWidth="2" fill="none" opacity=".8" />
      </g>

      {/* lion */}
      <g transform="translate(40 0)" filter={`url(#${id}-clay)`}>
        <path d="M178,262 Q198,278 216,252 Q208,264 198,256" fill="none" stroke="#b8691a" strokeWidth="4.4" strokeLinecap="round" />
        <ellipse cx="170" cy="246" rx="34" ry="20" fill={`url(#${id}-lion)`} />
        <rect x="146" y="254" width="9" height="19" rx="4" fill="#d98a2a" /><rect x="176" y="256" width="9" height="17" rx="4" fill="#d98a2a" />
        <circle cx="146" cy="236" r="21" fill={`url(#${id}-mane)`} />
        {Array.from({ length: 14 }, (_, k) => { const a = (k * 2 * Math.PI) / 14; return <circle key={k} cx={146 + 20 * Math.cos(a)} cy={236 + 20 * Math.sin(a)} r="5.4" fill={`url(#${id}-mane)`} />; })}
        <circle cx="146" cy="237" r="13.5" fill="#f2b957" />
        <ellipse cx="141" cy="233" rx="2.6" ry="1.6" fill="#fff" /><ellipse cx="151" cy="233" rx="2.6" ry="1.6" fill="#fff" /><circle cx="141" cy="233" r="1.1" fill={INK} /><circle cx="151" cy="233" r="1.1" fill={INK} />
        <path d="M143,239 L146,242 L149,239 Z" fill="#7a3410" /><path d="M140,245 Q146,250 152,245" stroke={DEEP} strokeWidth="1.3" fill="none" />
      </g>

      {/* trishul */}
      <line x1={LEFT[3][0]} y1={LEFT[3][1] - 22} x2="50" y2="262" stroke={`url(#${id}-gold)`} strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M${LEFT[3][0] - 9},${LEFT[3][1] - 38} V${LEFT[3][1] - 28} Q${LEFT[3][0]},${LEFT[3][1] - 22} ${LEFT[3][0] + 9},${LEFT[3][1] - 28} V${LEFT[3][1] - 38} M${LEFT[3][0]},${LEFT[3][1] - 44} V${LEFT[3][1] - 24}`} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* arms */}
      <g filter={`url(#${id}-clay)`}>
        {LEFT.map((h, i) => <Arm key={`l${i}`} s={SL} h={h} side={-1} id={id} />)}
        {RIGHT.map((h, i) => <Arm key={`r${i}`} s={SR} h={h} side={1} id={id} />)}
      </g>

      {/* weapons */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M52,40 L66,6" stroke="#dfe8f2" strokeWidth="3.2" fill="none" /><path d="M66,6 L60,22" stroke="#fff" strokeWidth=".8" /><path d="M46,34 L58,44" stroke={`url(#${id}-gold)`} strokeWidth="3.2" />
        <g transform="translate(14 74)"><circle r="12" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="3.2" /><circle r="3" fill={GOLD} />{[0, 45, 90, 135].map((r) => <line key={r} x1="-12" x2="12" stroke={GOLD} strokeWidth="1" transform={`rotate(${r})`} />)}</g>
        <path d="M14,92 Q0,112 14,132" fill="none" stroke="#8a4f1a" strokeWidth="3" /><line x1="14" y1="92" x2="14" y2="132" stroke={PALE} strokeWidth=".8" />
        <path d="M38,182 Q56,176 62,190 Q54,206 42,208 Q34,196 38,182 Z" fill={RED} stroke={`url(#${id}-gold)`} strokeWidth="1.8" /><circle cx="50" cy="192" r="3" fill={`url(#${id}-gold)`} />
        <path d="M188,40 L176,6" stroke="#8a4f1a" strokeWidth="2.6" fill="none" /><path d="M176,6 L168,14 L182,16 Z" fill="#dfe8f2" stroke="#9fb0c4" strokeWidth=".8" />
        <path d="M206,72 Q198,60 212,58 Q226,60 224,72 Q222,86 210,84 Q204,80 206,72 Z" fill="#fffaf0" stroke={GOLD} strokeWidth="1.6" /><path d="M210,60 Q216,66 214,76" fill="none" stroke={GOLD} strokeWidth="1" />
        <line x1="222" y1="108" x2="232" y2="76" stroke="#8a4f1a" strokeWidth="2.8" /><ellipse cx="236" cy="68" rx="6.5" ry="9" transform="rotate(16 236 68)" fill={`url(#${id}-gold)`} />
        <g transform="translate(214 138)">{[-40, 0, 40].map((a) => <path key={a} d="M0,6 Q10,-8 0,-20 Q-10,-8 0,6 Z" transform={`rotate(${a})`} fill="#f9c6d2" stroke="#d9697c" strokeWidth=".8" />)}</g>
        <path d="M196,184 Q214,172 206,194 Q198,212 214,214" fill="none" stroke="#3f7d3a" strokeWidth="3.6" /><circle cx="214" cy="214" r="2.8" fill="#3f7d3a" />
      </g>

      {/* saree with pleats */}
      <g filter={`url(#${id}-clay)`}>
        <path d="M90,166 H150 L166,268 H74 Z" fill={`url(#${id}-saree)`} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${96 + i * 8},172 Q${92 + i * 10},220 ${84 + i * 12},266`} stroke={i % 2 ? "#f6b0b0" : "#4a0714"} strokeOpacity=".28" strokeWidth="2.2" fill="none" />)}
        <path d="M74,258 H166" stroke={`url(#${id}-gold)`} strokeWidth="4" /><path d="M73,264 H167" stroke={PALE} strokeWidth="1.2" strokeDasharray="3 3" />
        <ellipse cx="104" cy="268" rx="10" ry="4" fill={`url(#${id}-skin)`} /><ellipse cx="140" cy="268" rx="10" ry="4" fill={`url(#${id}-skin)`} />
      </g>

      {/* torso, blouse, pallu */}
      <g filter={`url(#${id}-clay)`}>
        <path d="M99,114 Q120,104 141,114 L146,170 H94 Z" fill={`url(#${id}-skin)`} />
        <path d="M100,119 Q120,109 140,119 L141,143 Q120,152 99,143 Z" fill={RED} />
        <path d="M100,119 Q120,109 140,119" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1.6" />
        <path d="M99,143 Q120,152 141,143" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1.6" />
        <path d="M98,152 Q120,160 142,152" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.4" />
        <path d="M104,114 L98,166 L108,170 L126,128 Z" fill={`url(#${id}-saree)`} opacity=".95" />
        <path d="M104,114 L98,166" stroke={`url(#${id}-gold)`} strokeWidth="2.4" />
      </g>
      <path d="M105,113 Q120,138 135,113" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.8" /><path d="M107,114 Q120,150 133,114" fill="none" stroke={PALE} strokeWidth="1.4" strokeDasharray="1.4 2.4" />
      <circle cx="120" cy="134" r="3.4" fill={RED} stroke={`url(#${id}-gold)`} strokeWidth="1.2" />

      {/* hair, neck, face */}
      <path d="M96,76 Q92,112 100,138 Q106,112 104,86 Z M144,76 Q148,112 140,138 Q134,112 136,86 Z" fill="#1a0a0c" />
      <rect x="113" y="100" width="14" height="16" rx="5" fill={SHADE} />
      <path d="M113,108 Q120,114 127,108" fill="none" stroke="#fff" strokeOpacity=".0" />
      <circle cx="120" cy="82" r="32" fill="none" stroke={PALE} strokeWidth="1.2" opacity=".75" />
      <path d="M102,80 Q102,63 120,62 Q138,63 138,80 Q137,96 128,104 Q120,110 112,104 Q103,96 102,80 Z" fill={`url(#${id}-face)`} filter={`url(#${id}-clay)`} />
      <path d="M104,76 Q120,58 136,76 Q130,64 120,63 Q110,64 104,76 Z" fill="#1a0a0c" />
      {/* ears + jhumka */}
      <ellipse cx="101.5" cy="86" rx="2.6" ry="4.6" fill={SHADE} /><ellipse cx="138.5" cy="86" rx="2.6" ry="4.6" fill={SHADE} />
      {[101.5, 138.5].map((x) => <g key={x}><circle cx={x} cy="91.5" r="2.2" fill={`url(#${id}-gold)`} /><path d={`M${x - 2.6},94 H${x + 2.6} L${x},99 Z`} fill={`url(#${id}-gold)`} /><circle cx={x} cy="100.4" r="1.1" fill="#fff4d0" /></g>)}
      {/* eyes: long, almond, kajal-lined */}
      <path d="M104,81 Q112,74.5 119.5,80.5 Q112,85.6 104,81 Z" fill="#fff" /><path d="M120.5,80.5 Q128,74.5 136,81 Q128,85.6 120.5,80.5 Z" fill="#fff" />
      <circle cx="112" cy="80.4" r="2.5" fill="#3a1a10" /><circle cx="128" cy="80.4" r="2.5" fill="#3a1a10" /><circle cx="112.8" cy="79.6" r=".8" fill="#fff" /><circle cx="128.8" cy="79.6" r=".8" fill="#fff" />
      <path d="M102.5,81.5 Q112,72.5 120,80.2 M120,80.2 Q128,72.5 137.5,81.5" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M103,76 Q111,68.5 119,74 M121,74 Q129,68.5 137,76" fill="none" stroke="#2a120c" strokeWidth="1.7" strokeLinecap="round" />
      {/* nose, nath, lips, cheeks */}
      <path d="M120,80 Q118.5,90 117,94 Q120,96 123,94 Q121.5,90 120,80" fill="none" stroke={SHADE} strokeWidth="1" strokeLinecap="round" opacity=".85" />
      <circle cx="116.6" cy="95" r="2.4" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1" /><circle cx="116.6" cy="97.6" r="1" fill={RED} />
      <ellipse cx="108" cy="92" rx="5" ry="3" fill="#e08a6a" opacity=".28" /><ellipse cx="132" cy="92" rx="5" ry="3" fill="#e08a6a" opacity=".28" />
      <path d="M113,100 Q116.5,98 120,99.4 Q123.5,98 127,100 Q120,102.8 113,100 Z" fill="#a3182a" /><path d="M114,100.4 Q120,106.4 126,100.4 Q120,102.6 114,100.4 Z" fill="#cf3a3e" />
      {/* tilak + third eye */}
      <ellipse cx="120" cy="69.5" rx="2" ry="3.2" fill={RED} /><path d="M120,63 V76" stroke={`url(#${id}-gold)`} strokeWidth=".8" opacity=".8" />

      {/* mukut */}
      <g filter={`url(#${id}-clay)`}>
        <path d="M99,70 Q97,52 107,46 L111,34 L120,44 L129,34 L133,46 Q143,52 141,70 Q120,59 99,70 Z" fill={`url(#${id}-gold)`} />
        <path d="M120,44 Q113,24 120,10 Q127,24 120,44 Z" fill={`url(#${id}-gold)`} />
        {[-1, 0, 1].map((k) => <circle key={k} cx={120 + k * 11} cy={56 + (k ? 3 : 0)} r={k ? 2.3 : 3.4} fill={k ? "#2f8a4a" : RED} stroke="#fff4d0" strokeWidth=".7" />)}
        {[-1, 1].map((sd) => <path key={sd} d={`M${120 + sd * 20},62 Q${120 + sd * 30},46 ${120 + sd * 34},66`} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.2" />)}
        <circle cx="120" cy="9" r="3.4" fill={RED} stroke="#fff4d0" strokeWidth=".7" />
      </g>
    </svg>
  );
}

export default function DurgaProtima({ className = "", id = "dp" }: { className?: string; id?: string }) {
  const [photo, setPhoto] = useState(false);
  useEffect(() => { const im = new window.Image(); im.onload = () => setPhoto(true); im.src = PHOTO; }, []);
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "240 / 300" }} aria-hidden="true">
      <Sculpture id={id} />
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={PHOTO} alt="" className="absolute inset-0 h-full w-full object-contain" />
      )}
    </div>
  );
}
