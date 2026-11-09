"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { Kicker, Lead, Title } from "@/components/ui/Typography";
import AiCard from "./AiCard";
import { aiItems } from "@/data/work";

export default function AiLab() {
  // First guess per card counts toward the score.
  const [guesses, setGuesses] = useState<Record<number, boolean>>({});
  const tries = Object.keys(guesses).length;
  const right = Object.values(guesses).filter(Boolean).length;
  const total = aiItems.length;

  const score =
    tries === 0
      ? ""
      : tries < total
        ? `Guessed ${tries} of ${total}`
        : `You spotted ${right} of ${total}. Now imagine this for your brand.`;

  return (
    <Section id="ai-lab" className="bg-raised">
      <Kicker>AI Lab</Kicker>
      <Title delay={0.04}>Real or AI? Take a guess</Title>
      <Lead delay={0.08}>
        We create realistic product visuals and UGC-style videos with AI — campaign-quality content
        without the cost of a photoshoot.
      </Lead>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {aiItems.map((item, i) => (
          <AiCard
            key={item.src}
            item={item}
            delay={i * 0.04}
            onGuess={(ok) => setGuesses((g) => (i in g ? g : { ...g, [i]: ok }))}
          />
        ))}
      </div>

      <p aria-live="polite" className="mt-8 min-h-7 text-base font-medium">
        {score}
      </p>
      <p className="mt-1 text-sm text-muted">Spec concepts, not official brand campaigns</p>
    </Section>
  );
}
