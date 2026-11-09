"use client";

import { useRef } from "react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";

type Props = { value: number; prefix?: string; suffix?: string; className?: string };

/** Counts from 0 up to `value` the first time it scrolls into view. */
export default function Counter({ value, prefix = "", suffix = "", className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    const n = { v: 0 };
    gsap.to(n, {
      v: value,
      duration: 1.2,
      ease: EASE,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(n.v)}${suffix}`;
      },
    });
  });

  return (
    <b ref={ref} className={className}>
      {prefix}0{suffix}
    </b>
  );
}
