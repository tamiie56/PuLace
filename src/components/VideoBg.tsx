"use client";
import { useEffect, useRef } from "react";

// Plays only while on screen (saves CPU/GPU).
export default function VideoBg({ className = "", src = "/videos/xmas-snow-loop.mp4" }: { className?: string; src?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={className} src={src} muted loop playsInline preload="metadata" aria-hidden />;
}
