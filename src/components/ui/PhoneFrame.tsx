import type { ReactNode } from "react";

/** Phone shell: 40 outer radius − 8 padding = 32 inner radius. Children fill the 9:16 screen. */
export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-[40px] bg-ink p-2 shadow-[0_24px_48px_rgb(31_27_22/0.14)]">
      <div className="absolute left-1/2 top-4 z-[3] h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative aspect-[9/16] overflow-hidden rounded-[32px] bg-black">{children}</div>
    </div>
  );
}
