import type { ReactNode } from "react";
import { reveal as revealProps } from "@/lib/reveal";

type Base = { children: ReactNode; delay?: number; reveal?: boolean };

const anim = (on = true, delay = 0) => (on ? revealProps(delay) : {});

/** Small mono label above a section title, e.g. "Case study 01 · Scriptwriting". */
export function Kicker({ children, delay, reveal, color = "text-muted" }: Base & { color?: string }) {
  return (
    <p {...anim(reveal, delay)} className={`mb-4 font-mono text-xs ${color}`}>
      {children}
    </p>
  );
}

export function Title({
  children,
  delay,
  reveal,
  size = "text-[clamp(32px,4vw,52px)]",
}: Base & { size?: string }) {
  return (
    <h2 {...anim(reveal, delay)} className={`font-medium leading-[1.05] tracking-[-.035em] ${size}`}>
      {children}
    </h2>
  );
}

export function Lead({
  children,
  delay,
  reveal,
  color = "text-soft",
  className = "mt-6",
}: Base & { color?: string; className?: string }) {
  return (
    <p {...anim(reveal, delay)} className={`max-w-xl text-lg leading-relaxed ${color} ${className}`}>
      {children}
    </p>
  );
}
