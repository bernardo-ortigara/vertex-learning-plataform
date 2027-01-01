import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { GlassShell } from "./button";

type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> & {
  "aria-label": string;
  variant?: "glass" | "ghost";
  /** lg is the 44px mobile size. */
  size?: "md" | "lg";
};

/** Icon-only action. Pass an 18px icon as the child. */
export function IconButton({
  variant = "ghost",
  size = "md",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  const isGlass = variant === "glass";
  const button = (
    <button
      type={type}
      className={cn(
        "hit-area focus-ring inline-flex shrink-0 items-center justify-center rounded-full text-primary",
        "transition-[background-color,scale] duration-150 active:duration-100",
        "not-disabled:hover:bg-hover not-disabled:active:bg-pressed disabled:text-disabled",
        size === "md" ? "size-(--control-md)" : "size-(--control-lg)",
        isGlass ? "-m-px" : "not-disabled:active:scale-[0.97] motion-reduce:active:scale-100",
        !isGlass && className,
      )}
      {...props}
    />
  );

  return isGlass ? <GlassShell className={className}>{button}</GlassShell> : button;
}
