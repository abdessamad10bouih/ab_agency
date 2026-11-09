import { PenLine, TrendingUp, Zap } from "lucide-react";
import Section from "@/components/ui/Section";
import { Kicker, Title } from "@/components/ui/Typography";
import { reasons } from "@/data/services";
import { reveal } from "@/lib/reveal";

const icons = { pen: PenLine, chart: TrendingUp, zap: Zap };

export default function Why() {
  return (
    <Section pad="pb-24 sm:pb-32">
      <Kicker>Why The AB Agency</Kicker>
      <Title delay={0.04}>Why brands work with us</Title>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => {
          const Icon = icons[reason.icon];
          return (
            <div
              key={reason.title}
              {...reveal(i * 0.04)}
              className="rounded-2xl border border-ink/10 bg-card p-6 sm:p-8"
            >
              <Icon size={18} strokeWidth={1.5} className="text-muted" />
              <h3 className="mt-6 text-2xl font-medium leading-tight tracking-[-.02em]">{reason.title}</h3>
              <p className="mt-2 text-[15px] text-soft">{reason.text}</p>
            </div>
          );
        })}
      </div>

      <p {...reveal()} className="mt-8 text-soft">
        We work in <b className="font-medium text-ink">Arabic, French and English</b> — for audiences
        in Europe, the Gulf and the Arab world.
      </p>
    </Section>
  );
}
