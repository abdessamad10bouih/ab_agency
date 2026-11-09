import Section from "@/components/ui/Section";
import { Kicker, Title } from "@/components/ui/Typography";
import { track } from "@/data/track";
import { reveal } from "@/lib/reveal";

export default function TrackRecord() {
  return (
    <Section pad="pb-24 sm:pb-32">
      <Kicker>Track record</Kicker>
      <Title delay={0.04}>Experience behind the work</Title>

      <div className="mt-12 grid gap-3">
        {track.map((item) => (
          <div
            key={item.title}
            {...reveal()}
            className="grid items-baseline gap-2 rounded-2xl border border-ink/10 bg-card p-6 transition-colors duration-150 hover:border-ink/25 sm:px-8 lg:grid-cols-[160px_1fr_1.3fr] lg:gap-8"
          >
            <span className="font-mono text-xs text-muted">{item.period}</span>
            <h3 className="text-xl font-medium leading-snug">{item.title}</h3>
            <p className="text-[15px] text-soft">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
