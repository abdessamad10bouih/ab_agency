import { ArrowUpRight } from "lucide-react";
import { reveal } from "@/lib/reveal";
import type { Service } from "@/data/services";

/** One service line. Hover is a surface step plus a 2px arrow nudge. */
export default function ServiceRow({ index, title, text }: Service & { index: number }) {
  return (
    <div
      {...reveal()}
      className="group grid grid-cols-[32px_1fr_24px] items-center gap-x-4 gap-y-2 border-b border-ink/10 px-2 py-6 transition-colors duration-150 hover:bg-card lg:grid-cols-[64px_1fr_1.2fr_24px] lg:gap-x-8 lg:px-4"
    >
      <span className="font-mono text-xs text-muted tabular-nums">
        {String(index).padStart(2, "0")}
      </span>
      <h4 className="text-xl font-medium leading-tight tracking-[-.02em] lg:text-2xl">{title}</h4>
      <p className="col-start-2 row-start-2 text-[15px] text-soft lg:col-start-auto lg:row-start-auto">
        {text}
      </p>
      <span className="col-start-3 row-start-1 text-muted transition-[color,translate] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink lg:col-start-auto lg:row-start-auto">
        <ArrowUpRight size={18} strokeWidth={1.5} />
      </span>
    </div>
  );
}
