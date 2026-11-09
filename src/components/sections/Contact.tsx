import Section from "@/components/ui/Section";
import { Kicker, Lead, Title } from "@/components/ui/Typography";
import CopyEmail from "./CopyEmail";
import { EMAIL } from "@/data/site";
import { reveal } from "@/lib/reveal";

export default function Contact() {
  return (
    <Section id="contact" pad="pt-24 pb-12 sm:pt-32" className="bg-indigo text-center text-paper">
      <Kicker color="text-lilac">Let’s work together</Kicker>
      <Title delay={0.04} size="text-[clamp(40px,6.4vw,88px)]">
        Ready to get <span className="hl">watched</span>?
      </Title>
      <Lead delay={0.08} color="text-lilac" className="mx-auto mt-6">
        Content, a new website or an AI agent — tell us about your brand. We’ll reply with ideas on
        how to grow it.
      </Lead>

      <div {...reveal(0.12)}>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-12 inline-block break-all border-b-2 border-lime pb-1 text-[clamp(20px,3vw,36px)] font-medium leading-tight tracking-[-.02em]"
        >
          {EMAIL}
        </a>
      </div>

      <CopyEmail />

      <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t border-paper/20 pt-6 text-sm text-lilac">
        <span>© 2026 The AB Agency</span>
        <span>Content · Social · Video · Websites · AI agents</span>
      </footer>
    </Section>
  );
}
