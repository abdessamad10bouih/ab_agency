"use client";

import { useRef, type PointerEvent, type RefObject } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type VideoRef = RefObject<HTMLVideoElement | null>;
type Props = { afterRef: VideoRef; beforeRef: VideoRef };

const label = "absolute top-4 z-[4] rounded-md px-2 py-1 font-mono text-xs";

/** Draggable before/after split over two synced videos. */
export default function CompareSlider({ afterRef, beforeRef }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const hint = useRef<gsap.core.Timeline>(null);

  const setPos = (p: number) => {
    gsap.set(afterRef.current, { clipPath: `inset(0 0 0 ${p}%)` });
    gsap.set(handle.current, { left: `${p}%` });
  };

  const fromPointer = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(gsap.utils.clamp(0, 100, ((clientX - r.left) / r.width) * 100));
  };

  useGSAP(() => {
    const a = afterRef.current!;
    const b = beforeRef.current!;

    // Play both from the start while visible, pause when off screen.
    ScrollTrigger.create({
      trigger: box.current,
      start: "top 75%",
      end: "bottom 25%",
      onToggle: ({ isActive }) => {
        if (isActive) {
          a.currentTime = 0;
          b.currentTime = 0;
          a.play().catch(() => {});
          b.play().catch(() => {});
        } else {
          a.pause();
          b.pause();
        }
      },
    });

    // One small nudge of the handle so it reads as draggable.
    const pos = { p: 50 };
    const update = () => setPos(pos.p);
    hint.current = gsap
      .timeline({ scrollTrigger: { trigger: box.current, start: "top 60%", once: true } })
      .to(pos, { p: 36, duration: 0.5, ease: "power2.inOut", onUpdate: update })
      .to(pos, { p: 50, duration: 0.6, ease: "power2.inOut", onUpdate: update });

    // Keep the two videos in step.
    const sync = setInterval(() => {
      if (!a.paused && Math.abs(a.currentTime - b.currentTime) > 0.25) b.currentTime = a.currentTime;
    }, 1000);
    return () => clearInterval(sync);
  });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    hint.current?.kill();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  };

  return (
    <div data-cursor="Drag" className="rounded-[32px] bg-night-raised p-2">
      <div
        ref={box}
        onPointerDown={down}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        className="relative aspect-[9/16] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl"
      >
        <video
          ref={beforeRef}
          src="/v/before.mp4"
          poster="/v/before.jpg"
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover brightness-[.85] grayscale"
        />
        <video
          ref={afterRef}
          src="/v/after.mp4"
          poster="/v/after.jpg"
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover"
          style={{ clipPath: "inset(0 0 0 50%)" }}
        />
        <span className={`${label} left-4 bg-night/70 text-cream`}>Before</span>
        <span className={`${label} right-4 bg-lime text-ink`}>After</span>
        <div ref={handle} className="absolute inset-y-0 left-1/2 z-[5] w-0.5 -translate-x-1/2 bg-lime">
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-[0_4px_12px_rgb(0_0_0/0.3)]">
            <ChevronsLeftRight size={18} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </div>
  );
}
