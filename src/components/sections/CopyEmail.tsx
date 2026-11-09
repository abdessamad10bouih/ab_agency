"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Button from "@/components/ui/Button";
import { EMAIL } from "@/data/site";
import { reveal } from "@/lib/reveal";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const Icon = copied ? Check : Copy;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setFallback(EMAIL);
    }
  };

  return (
    <div {...reveal(0.16)}>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href={`mailto:${EMAIL}`} variant="accent">
          Send us an email
        </Button>
        <Button variant="onIndigo" onClick={copy}>
          <Icon size={18} strokeWidth={1.5} />
          {copied ? "Copied" : "Copy email"}
        </Button>
      </div>
      <span aria-live="polite" className="mt-4 block min-h-5 text-sm text-lilac">
        {fallback}
      </span>
    </div>
  );
}
