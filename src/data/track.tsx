import type { ReactNode } from "react";

const B = ({ children }: { children: ReactNode }) => <b className="font-medium text-ink">{children}</b>;

export const track: { period: string; title: string; text: ReactNode }[] = [
  {
    period: "2024 — now",
    title: "Content & community for international clients",
    text: (
      <>
        Social media management, scripts and community strategy across Instagram, TikTok, LinkedIn
        and Facebook — <B>+35% engagement</B>, KPI reporting and automated workflows.
      </>
    ),
  },
  {
    period: "2026 — now",
    title: "Raeda",
    text: "Building an Arabic brand that helps women use AI to grow their businesses — strategy, positioning and content.",
  },
  {
    period: "2022 — 2024",
    title: "Digital content & web projects",
    text: (
      <>
        Agency projects from concept to delivery — <B>+20% organic traffic</B> through SEO and
        content, plus responsive WordPress websites.
      </>
    ),
  },
  {
    period: "UX/UI design",
    title: "Design that converts",
    text: (
      <>
        User research and Figma prototypes with a <B>95% usability score</B> — so our content is
        built for conversion, not just likes.
      </>
    ),
  },
];
