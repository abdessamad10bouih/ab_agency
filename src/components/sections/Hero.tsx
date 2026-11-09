import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import HeroReel from "./HeroReel";
import HeroBackdrop from "./HeroBackdrop";

// Each line rises from behind a mask; the motion is run by layout/Intro.
function Line({ children }: { children: ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[.12em]">
      <span data-hero-line className="inline-block" style={{ transform: "translateY(110%)" }}>
        {children}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <header
      id="top"
      className="relative isolate flex min-h-svh items-center pb-16 pt-28 lg:pb-20 lg:pt-32"
    >
      <HeroBackdrop />
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
        <div>
          <h1 className="text-[clamp(40px,6vw,80px)] font-medium leading-[1.02] tracking-[-.045em]">
            <Line>We make content</Line>
            <Line>people actually</Line>
            <Line>
              <span className="hl">watch</span>
            </Line>
          </h1>
          <p data-hero className="mt-6 max-w-xl text-lg leading-relaxed text-soft sm:text-xl">
            A content studio for coaches, real estate and hospitality brands in France, Dubai and the
            Arab world. We write the scripts, cut the videos and build the websites and AI agents
            behind them.
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <Button href="#work">See the work</Button>
            <Button href="#contact" variant="secondary">
              Book a free call
            </Button>
          </div>
        </div>

        <HeroReel />
      </div>
    </header>
  );
}
