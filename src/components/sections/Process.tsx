import Section from "@/components/ui/Section";
import { Kicker, Title } from "@/components/ui/Typography";
import { processSteps } from "@/data/services";
import { reveal } from "@/lib/reveal";

export default function Process() {
  return (
    <Section id="process" pad="pb-24 sm:pb-32">
      <Kicker>How we work</Kicker>
      <Title delay={0.04}>From brief to growth</Title>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <li
            key={step.title}
            {...reveal(i * 0.04)}
            className="flex min-h-64 flex-col justify-between rounded-2xl border border-ink/10 bg-card p-6 transition-colors duration-150 hover:border-ink/25"
          >
            <span className="font-mono text-sm text-muted tabular-nums">0{i + 1}</span>
            <div>
              <h3 className="mt-8 text-2xl font-medium leading-tight tracking-[-.02em]">{step.title}</h3>
              <p className="mt-2 text-[15px] text-soft">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
