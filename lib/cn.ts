/** Joins class names. It does not resolve Tailwind conflicts, so avoid passing competing utilities. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
