import type { ReactNode } from "react";
import Section from "@/components/ui/Section";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { Kicker, Lead, Title } from "@/components/ui/Typography";
import HookChart from "./HookChart";
import PanImage from "./PanImage";
import { reveal } from "@/lib/reveal";

const tags = ["Leadership coach", "Instagram Reels", "France"];

// Mono view-count tag pinned to the phone edge (signature detail).
function Tag({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span
      className={`absolute z-[4] rounded-lg bg-card px-3 py-2 font-mono text-xs text-ink shadow-[0_8px_24px_rgb(31_27_22/0.12)] ${className}`}
    >
      {children}
    </span>
  );
}

export default function HooksCase() {
  return (
    <Section pad="pb-24 sm:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <Kicker>Case study 01 · Scriptwriting</Kicker>
          <Title delay={0.04}>Hooks that stop the scroll</Title>
        </div>
        <ul {...reveal(0.08)} className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md border border-ink/10 px-3 py-1 text-sm text-soft">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <Lead delay={0.08}>
        For Sarah Dabancens, a leadership &amp; neuroscience coach, we turned her audience’s real pain
        points into short-form scripts. Here’s a small sample — 9 reels, ranked by views.
      </Lead>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.4fr_.6fr] lg:gap-16">
        <div>
          <HookChart />
          <div
            {...reveal()}
            className="mt-8 grid items-center gap-6 rounded-2xl bg-night px-8 py-7 text-cream sm:grid-cols-[auto_1fr]"
          >
            <b className="text-5xl font-medium leading-none tracking-[-.04em] text-lime">320K+</b>
            <p className="text-[15px] leading-relaxed text-cream-soft">
              views across these 9 reels alone. The method: research the audience’s real struggles →
              write the hook around the pain → structure every second to keep them watching.
            </p>
          </div>
        </div>

        <div {...reveal(0.08)} className="relative mx-auto w-full max-w-72 lg:sticky lg:top-24 lg:max-w-none">
          <PhoneFrame>
            <PanImage src="/img/hooks.jpg" alt="Scripted reels with view counts" width={828} height={1396} />
          </PhoneFrame>
          <Tag className="-left-3 top-[18%] sm:-left-8">151K views · top hook</Tag>
          <Tag className="-right-3 bottom-[14%] sm:-right-6">9 reels · 320K+ views</Tag>
        </div>
      </div>
    </Section>
  );
}
