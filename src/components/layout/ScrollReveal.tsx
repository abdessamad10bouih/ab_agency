"use client";

import { EASE, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Fades every `[data-reveal]` element up 12px the first time it enters the viewport.
 * Render once, after the page content. Optional `data-delay` (seconds).
 */
export default function ScrollReveal() {
  useGSAP(() => {
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");

    if (prefersReducedMotion()) {
      gsap.set(els, { opacity: 1 });
      return;
    }

    els.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: EASE,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    });
  });

  return null;
}
