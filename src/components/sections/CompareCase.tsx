"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Timecode from "@/components/ui/Timecode";
import { Kicker, Lead, Title } from "@/components/ui/Typography";
import CompareSlider from "./CompareSlider";
import { editSteps } from "@/data/site";
import { reveal } from "@/lib/reveal";

export default function CompareCase() {
  const after = useRef<HTMLVideoElement>(null);
  const before = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const SoundIcon = muted ? Volume2 : VolumeX;

  const toggleSound = () => {
    const a = after.current;
    const b = before.current;
    if (!a || !b) return;
    a.muted = !a.muted;
    setMuted(a.muted);
    if (!a.muted) {
      a.currentTime = 0;
      b.currentTime = 0;
      a.play().catch(() => {});
    }
  };

  return (
    <Section id="before-after" className="bg-night text-cream">
      <Kicker color="text-cream-muted">Case study 02 · Editing and repurposing</Kicker>
      <Title delay={0.04}>Raw footage in, scroll-stopper out</Title>

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div {...reveal()} className="mx-auto w-full max-w-80">
          <CompareSlider afterRef={after} beforeRef={before} />
          <p className="mt-4 flex justify-between font-mono text-xs text-cream-muted">
            <span>Drag to compare</span>
            <Timecode videoRef={after} />
          </p>
        </div>

        <div {...reveal(0.08)}>
          <Lead reveal={false} color="text-cream-soft" className="">
            A long podcast recording becomes a short-form clip built for attention. Same footage —
            completely different performance.
          </Lead>
          <ol className="mt-8 grid gap-3">
            {editSteps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[40px_1fr] items-center gap-4 rounded-xl border border-cream/10 bg-night-card px-5 py-4 transition-colors duration-150 hover:border-cream/20"
              >
                <span className="font-mono text-sm text-cream-muted tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="text-base font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm text-cream-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Button variant="dark" onClick={toggleSound}>
              <SoundIcon size={18} strokeWidth={1.5} />
              {muted ? "Hear the after" : "Mute"}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
