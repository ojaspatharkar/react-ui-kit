"use client";

import { useId, type InputHTMLAttributes, type Ref } from "react";
import { cn } from "./cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Checkbox({ label, description, id, className, ref, ...props }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = `${inputId}-desc`;

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <span className="relative mt-0.5 inline-flex">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-describedby={description ? descId : undefined}
          className={cn(
            "peer size-5 shrink-0 cursor-pointer appearance-none rounded-md border border-line bg-surface transition-colors",
            "checked:border-accent checked:bg-accent",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            "disabled:cursor-not-allowed disabled:opacity-50",
          )}
          {...props}
        />
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-5 text-accent-fg opacity-0 peer-checked:opacity-100"
        >
          <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-col">
        <label htmlFor={inputId} className="cursor-pointer text-sm font-medium text-fg">
          {label}
        </label>
        {description && (
          <span id={descId} className="text-xs text-fg-muted">
            {description}
          </span>
        )}
      </span>
    </div>
  );
}
