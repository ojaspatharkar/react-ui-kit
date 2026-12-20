"use client";

import { useState, type ReactNode } from "react";

export function Section({
  id,
  title,
  description,
  a11y,
  code,
  children,
}: {
  id: string;
  title: string;
  description: string;
  /** Accessibility notes shown as small tags. */
  a11y?: string[];
  code: string;
  children: ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-semibold tracking-tight text-fg">{title}</h2>
      <p className="mt-1 max-w-2xl text-sm text-fg-muted">{description}</p>
      {a11y && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Accessibility features">
          {a11y.map((note) => (
            <li key={note} className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-fg-muted">
              {note}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <div className="flex min-h-36 flex-wrap items-center gap-4 bg-surface bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-size-[16px_16px] p-8">
          {children}
        </div>
        <div className="relative border-t border-line bg-muted/50">
          <button
            type="button"
            onClick={copy}
            className="absolute right-3 top-3 rounded-md border border-line bg-surface px-2 py-1 text-xs text-fg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <pre className="overflow-x-auto p-5 pr-20 font-mono text-[13px] leading-relaxed text-fg">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
