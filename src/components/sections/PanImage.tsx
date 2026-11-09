"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type Props = { src: string; alt: string; width: number; height: number };

/** Tall screenshot that slowly scrolls up and down inside its frame. */
export default function PanImage({ src, alt, width, height }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.to(img.current, {
      y: () => box.current!.offsetHeight - img.current!.offsetHeight,
      duration: 14,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <div ref={box} className="absolute inset-0">
      <Image ref={img} src={src} alt={alt} width={width} height={height} sizes="300px" className="h-auto w-full" />
    </div>
  );
}
