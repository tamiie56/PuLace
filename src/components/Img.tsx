"use client";
import { useState } from "react";

// Image with graceful fallback so the layout never breaks if a remote photo fails to load.
export default function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-neutral-200 text-xs font-medium text-neutral-500 ${className}`} role="img" aria-label={alt}>
        {alt}
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />;
}
