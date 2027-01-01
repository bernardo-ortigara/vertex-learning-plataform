import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Glass } from "./glass";

type ButtonStyle = {
  /** primary: one per view. glass: actions on floating chrome. ghost: quiet actions in content. */
  variant?: "primary" | "glass" | "ghost";
  size?: "md" | "lg";
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

const base =
  "hit-area focus-ring inline-flex items-center justify-center gap-2 rounded-full text-label whitespace-nowrap select-none " +
  "transition-[background-color,scale] duration-150 active:duration-100 disabled:text-disabled";

const press = "not-disabled:active:scale-[0.97] motion-reduce:active:scale-100";

const wash = "text-primary not-disabled:hover:bg-hover not-disabled:active:bg-pressed";

const variants = {
  primary: cn(
    press,
    "bg-accent text-on-accent not-disabled:hover:bg-accent-hover not-disabled:active:bg-accent-pressed disabled:bg-sunken",
  ),
  ghost: cn(press, wash),
  // The glass shell scales instead, so the material moves with the label. The margin sits it over the rim.
  glass: cn(wash, "-my-px grow"),
};

const sizes = {
  md: "h-(--control-md) px-4",
  lg: "h-(--control-lg) px-6",
};

/** Wraps the control rather than sitting inside it, which keeps the button's markup valid. */
export function GlassShell({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Glass
      className={cn(
        "inline-flex transition-[scale] duration-100 has-[:active:not(:disabled)]:scale-[0.97] motion-reduce:has-[:active]:scale-100",
        className,
      )}
      contentClassName="flex grow"
    >
      {children}
    </Glass>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  className,
  children,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyle) {
  const isGlass = variant === "glass";
  const button = (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], !isGlass && className)}
      {...props}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );

  return isGlass ? <GlassShell className={className}>{button}</GlassShell> : button;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & ButtonStyle) {
  const isGlass = variant === "glass";
  const link = (
    <Link className={cn(base, variants[variant], sizes[size], !isGlass && className)} {...props}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </Link>
  );

  return isGlass ? <GlassShell className={className}>{link}</GlassShell> : link;
}
