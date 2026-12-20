/** Joins class names, skipping falsy values. Tiny, dependency-free. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
