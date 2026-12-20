import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

/* ---------- Badge ---------- */

const badgeVariants = {
  neutral: "bg-muted text-fg",
  accent: "bg-accent/12 text-accent ring-accent/25",
  success: "bg-success/12 text-success ring-success/25",
  warning: "bg-warning/15 text-warning ring-warning/30",
  danger: "bg-danger/12 text-danger ring-danger/25",
} as const;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof badgeVariants;
  /** Show a small status dot before the text. */
  dot?: boolean;
}

export function Badge({ variant = "neutral", dot, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ring-line",
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

/* ---------- Card ---------- */

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  footer?: ReactNode;
}

export function Card({ title, description, footer, className, children, ...props }: CardProps) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-surface shadow-sm", className)} {...props}>
      {(title || description) && (
        <div className="px-6 pt-6">
          {title && <h3 className="text-base font-semibold text-fg">{title}</h3>}
          {description && <p className="mt-1 text-sm text-fg-muted">{description}</p>}
        </div>
      )}
      {children && <div className="px-6 py-5">{children}</div>}
      {footer && <div className="border-t border-line bg-muted/40 px-6 py-3">{footer}</div>}
    </div>
  );
}

/* ---------- Avatar ---------- */

const avatarSizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-lg" } as const;

export interface AvatarProps {
  name: string;
  src?: string;
  size?: keyof typeof avatarSizes;
  status?: "online" | "offline";
  className?: string;
}

/** Shows an image, or the person's initials when no image is given. */
export function Avatar({ name, src, size = "md", status, className }: AvatarProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className={cn("rounded-full object-cover", avatarSizes[size])} />
      ) : (
        <span
          role="img"
          aria-label={name}
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-hover font-semibold text-accent-fg",
            avatarSizes[size],
          )}
        >
          {initials}
        </span>
      )}
      {status && (
        <span
          aria-label={status}
          role="img"
          className={cn(
            "absolute bottom-0 right-0 size-3 rounded-full ring-2 ring-surface",
            status === "online" ? "bg-success" : "bg-fg-subtle",
          )}
        />
      )}
    </span>
  );
}
