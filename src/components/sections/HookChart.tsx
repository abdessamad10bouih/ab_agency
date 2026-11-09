"use client";

import { useRef } from "react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";
import { hooks } from "@/data/site";

const TOP = Math.max(...hooks.map((h) => h.views));

/** Ranked hooks. Each row's bar is its share of the top result; only #1 gets the accent. */
export default function HookChart() {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } })
        .fromTo(
          "[data-row]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.04 },
        )
        .to("[data-fill]", { scaleX: 1, duration: 1, ease: EASE, stagger: 0.04 }, 0.2);
    },
    { scope: ref },
  );

  return (
    <ol ref={ref}>
      {hooks.map((hook, i) => (
        <li
          key={hook.text}
          data-row
          className="relative grid grid-cols-[32px_1fr_auto] items-center gap-3 border-t border-ink/10 px-3 py-4 opacity-0 last:border-b sm:grid-cols-[40px_1fr_auto] sm:gap-4"
        >
          <span
            data-fill
            className={`absolute inset-y-1 left-0 origin-left rounded-md ${i === 0 ? "bg-lime" : "bg-ink/5"}`}
            style={{ width: `${Math.max(4, (hook.views / TOP) * 100)}%`, transform: "scaleX(0)" }}
          />
          <span className="relative font-mono text-xs text-muted tabular-nums">0{i + 1}</span>
          <q className="relative text-[15px] sm:text-base">{hook.text}</q>
          <span className="relative font-mono text-sm tabular-nums sm:text-base">{hook.label}</span>
        </li>
      ))}
    </ol>
  );
}
