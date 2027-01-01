import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type AvatarProps = {
  name: string;
  size?: "sm" | "md" | "lg";
  /** A filled, square image. Initials show without one. */
  image?: ReactNode;
  /** Set when the name is already written beside the avatar. */
  decorative?: boolean;
  className?: string;
};

const sizes = {
  sm: "size-6 text-caption",
  md: "size-9 text-label",
  lg: "size-14 text-title-3",
};

function initials(name: string, count: number) {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return letters
    .map((word) => word.charAt(0).toUpperCase())
    .join("")
    .slice(0, count);
}

export function Avatar({ name, size = "md", image, decorative = false, className }: AvatarProps) {
  return (
    <span
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-sunken text-primary",
        sizes[size],
        className,
      )}
    >
      {image ?? initials(name, size === "sm" ? 1 : 2)}
    </span>
  );
}
