"use client";
import { useEffect, useMemo, useState } from "react";

const COLORS = ["#c1121f", "#f2a922", "#f6d98a", "#e8590c", "#f08a24", "#ffffff"];

// Place inside a `relative` parent. Increment `trigger` to fire a burst.
export default function ConfettiBurst({ trigger, count = 22 }: { trigger: number; count?: number }) {
  const [show, setShow] = useState(false);
  const parts = useMemo(
    () => Array.from({ length: count }, (_, i) => {
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
      return { x: Math.cos(a) * d, y: Math.sin(a) * d - 30, r: Math.random() * 540 - 270, c: COLORS[i % COLORS.length], delay: Math.random() * 0.08 };
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trigger, count]
  );
  useEffect(() => {
    if (!trigger) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 1200);
    return () => clearTimeout(t);
  }, [trigger]);
  if (!show) return null;
  return (
    <span aria-hidden="true" key={trigger}>
      {parts.map((p, i) => (
        <i key={i} className="burst-p" style={{ ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--r" as string]: `${p.r}deg`, ["--c" as string]: p.c, animationDelay: `${p.delay}s` }} />
      ))}
    </span>
  );
}
