import { cn } from "@/lib/cn";

/** Fixed gradient stops from the Figma Cover Art component. They are the same in both themes. */
const gradients = {
  blue: "linear-gradient(to bottom right, #4da8ff, #0066cc)",
  sky: "linear-gradient(to bottom right, #e6f2ff, #9ccbff)",
  midnight: "linear-gradient(to bottom right, #1f5fae, #0a1f3d)",
  silver: "linear-gradient(to bottom right, #f2f2f5, #c4c7cf)",
};

export type CoverGradient = keyof typeof gradients;

/** Stands in for a missing course image. */
export function CoverArt({
  gradient = "blue",
  className,
}: {
  gradient?: CoverGradient;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("aspect-video w-full", className)}
      style={{ backgroundImage: gradients[gradient] }}
    />
  );
}
