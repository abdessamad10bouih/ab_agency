"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; className?: string };

/** Muted looping video that only plays while it is on screen. */
export default function AutoPlayVideo({ src, poster, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.3 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      className={`size-full object-cover ${className}`}
    />
  );
}
