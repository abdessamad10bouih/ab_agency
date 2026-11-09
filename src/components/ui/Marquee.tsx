"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Row = { items: string[]; reverse?: boolean; className: string };

/** One dark band with slow, straight tickers. Items are doubled for a seamless loop. */
export default function Marquee({ rows }: { rows: Row[] }) {
  const band = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    band.current!.querySelectorAll<HTMLElement>("[data-track]").forEach((track) => {
      const reverse = track.dataset.track === "reverse";
      gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: 48, ease: "none", repeat: -1 },
      );
    });
  });

  return (
    <div ref={band} className="overflow-hidden whitespace-nowrap bg-night py-6 text-cream">
      {rows.map((row, r) => (
        <div key={r} data-track={row.reverse ? "reverse" : "forward"} className={`flex w-max ${row.className}`}>
          {[...row.items, ...row.items].map((item, i) => (
            <span
              key={i}
              aria-hidden={i >= row.items.length}
              className="inline-flex items-center gap-6 pr-6 after:text-cream-muted after:content-['/']"
            >
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
