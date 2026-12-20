"use client";

import { useId, type InputHTMLAttributes, type Ref } from "react";
import { cn } from "./cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Helper text shown below the field. */
  hint?: string;
  /** Error message. Marks the field invalid and replaces the hint. */
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({ label, hint, error, id, className, ref, ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-fg">
        {label}
        {props.required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "h-10 rounded-lg border bg-surface px-3 text-sm text-fg placeholder:text-fg-subtle transition-colors",
          "focus:outline-2 focus:outline-offset-0 focus:outline-accent focus:border-transparent",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-danger" : "border-line hover:border-fg-subtle",
          className,
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn("text-xs", error ? "text-danger" : "text-fg-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}
