import type { ReactNode } from "react";

type Props = {
  id?: string;
  className?: string;
  /** Vertical padding classes; replace to tighten a section. */
  pad?: string;
  children: ReactNode;
};

export default function Section({ id, className = "", pad = "py-24 sm:py-32", children }: Props) {
  return (
    <section id={id} className={`relative ${pad} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}
