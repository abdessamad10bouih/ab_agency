import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { Kicker, Lead, Title } from "@/components/ui/Typography";
import ServiceRow from "./ServiceRow";
import { serviceGroups } from "@/data/services";
import { reveal } from "@/lib/reveal";

export default function Services() {
  // Continuous numbering across both groups (01–14).
  const offsets = serviceGroups.map((_, g) =>
    serviceGroups.slice(0, g).reduce((sum, group) => sum + group.items.length, 0),
  );

  return (
    <Section id="services">
      <Kicker>What we do</Kicker>
      <Title delay={0.04}>Content, websites and AI</Title>
      <Lead delay={0.08}>
        One team for everything your brand needs online — from the script that gets the view to the
        website that gets the sale.
      </Lead>

      {serviceGroups.map((group, g) => (
        <div key={group.name} className="mt-16">
          <h3 {...reveal()} className="mb-4 text-sm font-medium text-indigo">
            {group.name}
          </h3>
          <div className="border-t border-ink/10">
            {group.items.map((service, i) => (
              <ServiceRow key={service.title} index={offsets[g] + i + 1} {...service} />
            ))}
          </div>
        </div>
      ))}

      <div {...reveal()} className="mt-12 flex flex-wrap items-center gap-4">
        <Button href="#contact">Get a quote</Button>
        <span className="text-sm text-soft">Packages tailored to your brand and budget</span>
      </div>
    </Section>
  );
}
