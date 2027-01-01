import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Glass } from "./glass";

type BadgeProps = {
  /** glass is only for badges over a thumbnail. */
  variant?: "neutral" | "accent" | "outline" | "glass";
  className?: string;
  children: ReactNode;
};

const variants = {
  neutral: "bg-sunken text-primary",
  accent: "bg-accent text-on-accent",
  outline: "border border-strong text-primary",
};

export function Badge({ variant = "neutral", className, children }: BadgeProps) {
  if (variant === "glass") {
    return (
      <Glass weight="clear" tint="thick" className={className} contentClassName="px-2 py-1 text-caption">
        {children}
      </Glass>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-1 text-caption whitespace-nowrap",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
