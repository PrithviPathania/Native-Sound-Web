"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-md border border-outline bg-surface-screen text-on-surface-screen",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-outline px-gutter-md py-gutter-sm">
        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
          {label ?? "SHELL"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied code" : "Copy code to clipboard"}
          className="inline-flex items-center gap-1.5 rounded-sm border border-outline px-2 py-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-gutter-md font-mono text-mono-sm leading-relaxed text-on-surface">
        <code>{code}</code>
      </pre>
    </div>
  );
}
