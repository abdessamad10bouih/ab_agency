"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { Kicker, Title } from "@/components/ui/Typography";
import WorkCard from "./WorkCard";
import { work } from "@/data/work";
import { gsap, useGSAP } from "@/lib/gsap";

/** On desktop the section pins and vertical scroll moves the cards sideways. */
export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + window.innerWidth * 0.08;
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance() * 1.4}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
        },
      });
    });
  });

  return (
    <section
      ref={section}
      id="work"
      className="relative overflow-hidden py-24 sm:py-32 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="wrap mb-12 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Kicker reveal={false}>Selected work</Kicker>
          <Title reveal={false}>Built for real brands</Title>
        </div>
        <Button href="#contact" variant="secondary">
          Start a project
        </Button>
      </div>

      <div
        ref={track}
        className="flex gap-6 px-[4vw] max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:pb-4 lg:gap-8 lg:pr-0"
      >
        <article className="flex w-72 shrink-0 snap-start flex-col justify-between rounded-[20px] border border-ink/10 bg-card p-8 lg:w-96">
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            Scroll <ArrowRight size={16} strokeWidth={1.5} />
          </p>
          <p className="text-2xl font-medium leading-snug tracking-[-.02em]">
            Motion content, social design and short-form video across coaching, real estate,
            hospitality and AI
          </p>
          <p className="font-mono text-xs text-muted">{work.length} projects</p>
        </article>
        {work.map((item) => (
          <WorkCard key={item.text} {...item} />
        ))}
      </div>

      <div className="mx-[4vw] mt-10 hidden h-0.5 overflow-hidden rounded-full bg-ink/10 lg:block">
        <span ref={bar} className="block h-full origin-left bg-ink" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
