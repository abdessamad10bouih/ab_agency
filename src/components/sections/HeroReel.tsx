"use client";

import { useRef } from "react";
import PhoneFrame from "@/components/ui/PhoneFrame";
import Timecode from "@/components/ui/Timecode";

/** The hero's visual: a real edited clip playing in a phone, with its live timecode. */
export default function HeroReel() {
  const video = useRef<HTMLVideoElement>(null);

  return (
    <figure data-hero className="mx-auto w-full max-w-64 sm:max-w-72 lg:max-w-80">
      <PhoneFrame>
        <video
          ref={video}
          src="/v/after.mp4"
          poster="/v/after.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="size-full object-cover"
        />
      </PhoneFrame>
      <figcaption className="mt-4 flex items-center justify-between gap-4 rounded-lg bg-paper/90 px-3 py-2 font-mono text-xs whitespace-nowrap text-muted">
        <span className="whitespace-nowrap">Podcast clip, edited</span>
        <Timecode videoRef={video} />
      </figcaption>
    </figure>
  );
}
