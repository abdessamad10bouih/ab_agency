"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site";

/** Below 1024px the nav links collapse into this one button. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const Icon = open ? X : Menu;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid size-9 cursor-pointer place-items-center rounded-lg border border-ink/10 bg-card text-ink"
      >
        <Icon size={18} strokeWidth={1.5} />
      </button>

      <div
        className={`absolute inset-x-0 top-16 border-y border-ink/10 bg-paper transition-[opacity,translate] duration-200 ease-out-soft ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="wrap flex flex-col py-2">
          {[...navLinks, { href: "#contact", label: "Start a project" }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
