"use client";

import { useState } from "react";

const EMAIL = "toku.yamazaki@randd-inc.com";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <a
        href={`mailto:${EMAIL}`}
        className="text-2xl sm:text-3xl lg:text-4xl font-light text-white hover:text-zinc-300 transition-colors w-fit border-b border-white/20 pb-1 hover:border-white/60"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="text-xs tracking-[0.3em] text-zinc-500 hover:text-zinc-300 transition-colors w-fit uppercase"
      >
        {copied ? "Copied" : "Copy to clipboard"}
      </button>
    </div>
  );
}
