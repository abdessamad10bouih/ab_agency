"use client";

import { useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { navLinks } from "@/data/site";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";

export default function Nav() {
  const [solid, setSolid] = useState(false);

  // Paper background and a hairline once the page has scrolled.
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setSolid(self.scroll() > 40),
    });
  });

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,box-shadow] duration-200 ${
        solid ? "bg-paper shadow-[0_1px_0_rgb(31_27_22/0.08)]" : ""
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap text-lg font-medium tracking-[-.02em]"
        >
          <Logo size={32} />
          The AB Agency
        </a>

        <div className="hidden gap-8 text-sm text-soft lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors duration-150 hover:text-ink">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button href="#contact" size="sm" className="max-sm:hidden">
            Start a project
          </Button>
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}
