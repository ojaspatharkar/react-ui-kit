"use client";

import { cloneElement, useEffect, useId, useState, type ReactElement } from "react";
import { cn } from "./cn";

const placements = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
} as const;

export interface TooltipProps {
  content: string;
  placement?: keyof typeof placements;
  /** A single focusable element, e.g. a Button. */
  children: ReactElement<{ "aria-describedby"?: string }>;
}

/** Shows on hover and keyboard focus; Escape hides it. */
export function Tooltip({ content, placement = "top", children }: TooltipProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVisible(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {cloneElement(children, { "aria-describedby": visible ? id : undefined })}
      <span
        role="tooltip"
        id={id}
        className={cn(
          "pointer-events-none absolute z-40 whitespace-nowrap rounded-md bg-fg px-2.5 py-1 text-xs font-medium text-bg shadow-md transition-opacity duration-150",
          placements[placement],
          visible ? "opacity-100" : "opacity-0",
        )}
        hidden={!visible}
      >
        {content}
      </span>
    </span>
  );
}
