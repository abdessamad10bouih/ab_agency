"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";
import { reveal } from "@/lib/reveal";
import type { AiItem } from "@/data/work";

type Props = { item: AiItem; delay: number; onGuess: (correct: boolean) => void };

const face = "absolute inset-0 overflow-hidden rounded-2xl border border-ink/10 backface-hidden";

/** Card that flips (GSAP rotationY) to reveal the answer. 16 radius − 8 inset = 8 on buttons. */
export default function AiCard({ item, delay, onGuess }: Props) {
  const inner = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState("");
  const [flipped, setFlipped] = useState(false);

  useGSAP(
    () => {
      gsap.to(inner.current, { rotationY: flipped ? 180 : 0, duration: 0.6, ease: EASE });
    },
    { dependencies: [flipped] },
  );

  const guess = (isAi: boolean) => {
    setResult(isAi ? "You got it" : "Not this time");
    onGuess(isAi);
    setFlipped(true);
  };

  return (
    <div {...reveal(delay)} className="perspective-[1200px]">
      <div ref={inner} className="relative aspect-[3/4] transform-3d">
        <div className={face}>
          {item.poster ? (
            <video src={item.src} poster={item.poster} autoPlay muted loop playsInline className="size-full object-cover" />
          ) : (
            <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          )}
          <div className="absolute inset-x-2 bottom-2 flex gap-2">
            {(["Real", "AI"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => guess(option === "AI")}
                className="h-10 flex-1 cursor-pointer rounded-lg bg-card/95 text-sm font-medium text-ink transition-colors duration-150 hover:bg-ink hover:text-cream"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className={`${face} flex rotate-y-180 flex-col items-center justify-center bg-night p-6 text-center text-cream`}>
          <b className="text-7xl font-medium leading-none tracking-[-.04em] text-lime">AI</b>
          <p className="mt-4 text-sm font-medium">{item.label}</p>
          <p className="mt-1 text-sm text-cream-soft">{result}</p>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            className="mt-6 inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-cream/15 px-4 text-sm transition-colors duration-150 hover:bg-night-raised"
          >
            <RotateCcw size={16} strokeWidth={1.5} />
            Look again
          </button>
        </div>
      </div>
    </div>
  );
}
