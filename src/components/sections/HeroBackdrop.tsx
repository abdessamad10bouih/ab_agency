"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed looping scene behind the hero (paper + autumn branches).
 * Paused on the poster frame for people who prefer reduced motion.
 */
export default function HeroBackdrop() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <video
        ref={ref}
        src="/v/animatedBG.mp4"
        poster="/v/animatedBG.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="size-full object-cover"
      />
      {/* Soft fade at the bottom so the scene settles into the page paper. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-paper" />
    </div>
  );
}
