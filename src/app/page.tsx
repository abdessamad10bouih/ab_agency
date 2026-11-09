import Intro from "@/components/layout/Intro";
import Cursor from "@/components/layout/Cursor";
import Nav from "@/components/layout/Nav";
import ScrollReveal from "@/components/layout/ScrollReveal";
import Marquee from "@/components/ui/Marquee";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import HooksCase from "@/components/sections/HooksCase";
import CompareCase from "@/components/sections/CompareCase";
import Work from "@/components/sections/Work";
import AiLab from "@/components/sections/AiLab";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import TrackRecord from "@/components/sections/TrackRecord";
import Why from "@/components/sections/Why";
import Contact from "@/components/sections/Contact";
import { marketTicker, serviceTicker } from "@/data/site";

export default function Home() {
  return (
    <>
      <Intro />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee
          rows={[
            { items: serviceTicker, className: "text-3xl font-medium tracking-[-.03em] sm:text-4xl" },
            { items: marketTicker, reverse: true, className: "mt-3 font-mono text-xs text-cream-soft" },
          ]}
        />
        <Stats />
        <HooksCase />
        <CompareCase />
        <Work />
        <AiLab />
        <Services />
        <Process />
        <TrackRecord />
        <Why />
        <Contact />
      </main>
      {/* Must come after the content so it can find every [data-reveal] element. */}
      <ScrollReveal />
    </>
  );
}
