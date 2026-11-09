"use client";

import { useRef } from "react";
import { EASE, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Short brand wipe (first visit per session only), then the page's one
 * entrance: headline lines rise from a mask and the rest of the hero fades up.
 */
export default function Intro() {
  const loader = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const lines = document.querySelectorAll("[data-hero-line]");
    const rest = document.querySelectorAll("[data-hero]");
    const seen = sessionStorage.getItem("ab-intro") === "1";
    sessionStorage.setItem("ab-intro", "1");

    if (prefersReducedMotion()) {
      gsap.set(loader.current, { display: "none" });
      gsap.set(lines, { y: 0, yPercent: 0 });
      gsap.set(rest, { opacity: 1 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: EASE } });
    if (seen) {
      tl.set(loader.current, { display: "none" });
    } else {
      tl.to(word.current, { y: 0, yPercent: 0, duration: 0.5 })
        .to(loader.current, { yPercent: -100, duration: 0.6, ease: "power3.inOut" }, "+=0.2")
        .set(loader.current, { display: "none" });
    }
    tl.to(lines, { y: 0, yPercent: 0, duration: 0.7, stagger: 0.06 }, seen ? 0 : "-=0.3").fromTo(
      rest,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
      "-=0.45",
    );
  });

  return (
    <div
      ref={loader}
      aria-hidden
      className="fixed inset-0 z-[200] flex items-center justify-center bg-indigo"
    >
      <span className="block overflow-hidden pb-2 text-[clamp(44px,7vw,96px)] font-medium leading-none tracking-[-.04em] text-paper">
        <span ref={word} className="inline-block" style={{ transform: "translateY(110%)" }}>
          The AB Agency
        </span>
      </span>
    </div>
  );
}
