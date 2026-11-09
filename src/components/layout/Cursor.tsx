"use client";

import { useRef } from "react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";

/**
 * Keeps the normal cursor, and shows a small label bubble only over
 * media marked with `data-cursor="Label"` (e.g. "Drag" on the slider).
 */
export default function Cursor() {
  const bubble = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = bubble.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.2, ease: EASE });
    const yTo = gsap.quickTo(el, "y", { duration: 0.2, ease: EASE });
    let active: HTMLElement | null = null;

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = (e.target as Element).closest<HTMLElement>("[data-cursor]");
      if (target === active) return;
      active = target;
      if (target) label.current!.textContent = target.dataset.cursor ?? "";
      gsap.to(el, { opacity: target ? 1 : 0, scale: target ? 1 : 0.8, duration: 0.18, ease: EASE });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  });

  return (
    <div
      ref={bubble}
      aria-hidden
      style={{ opacity: 0, transform: "scale(0.8)" }}
      className="pointer-events-none fixed left-0 top-0 z-[300] -ml-8 -mt-8 grid size-16 place-items-center rounded-full bg-lime font-mono text-xs text-ink [@media(hover:none)]:hidden"
    >
      <span ref={label} />
    </div>
  );
}
