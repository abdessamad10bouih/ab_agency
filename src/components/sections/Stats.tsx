import Section from "@/components/ui/Section";
import Counter from "./Counter";
import { stats } from "@/data/site";
import { reveal } from "@/lib/reveal";

export default function Stats() {
  return (
    <Section id="results">
      <div
        {...reveal()}
        className="grid gap-x-8 gap-y-10 border-t border-ink/10 pt-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <Counter
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              className="block text-6xl font-medium leading-none tracking-[-.04em] tabular-nums lg:text-7xl"
            />
            <p className="mx-auto mt-3 max-w-64 text-sm text-soft sm:mx-0">{stat.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
