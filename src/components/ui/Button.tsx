"use client";

import type { MouseEvent, ReactNode } from "react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";

const variants = {
  primary: "bg-ink text-cream hover:bg-[#3a332b]",
  secondary: "border border-ink/15 bg-card text-ink hover:bg-raised",
  accent: "bg-lime text-ink hover:bg-[#b5ef2c]",
  dark: "border border-cream/15 bg-night-raised text-cream hover:bg-[#302d29]",
  onIndigo: "border border-paper/30 text-paper hover:bg-paper/10",
};

const sizes = {
  md: "h-12 px-5 text-[15px]",
  sm: "h-9 px-4 text-sm",
};

type Props = {
  href?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

/** Button that leans a few pixels toward the cursor on hover. */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  children,
}: Props) {
  const { contextSafe } = useGSAP();

  const move = contextSafe((e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.1,
      y: (e.clientY - r.top - r.height / 2) * 0.2,
      duration: 0.3,
      ease: EASE,
    });
  });

  const leave = contextSafe((e: MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.4, ease: EASE });
  });

  const props = {
    className: `inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-medium transition-[background-color,border-color,color,scale] duration-150 ease-out-soft active:scale-[.98] ${variants[variant]} ${sizes[size]} ${className}`,
    onMouseMove: move,
    onMouseLeave: leave,
  };

  if (href) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} {...props}>
      {children}
    </button>
  );
}
