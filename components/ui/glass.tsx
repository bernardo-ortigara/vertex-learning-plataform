"use client";

import { LiquiGlass } from "@liqui-design/glass";
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Starting values from design/design-system.md. Tune them here only. */
const weights = {
  clear: { frost: 0.1, refraction: 45, bezel: 11, shadow: "shadow-glass-clear" },
  regular: { frost: 0.54, refraction: 60, bezel: 12, shadow: "shadow-glass-regular" },
  thick: { frost: 0.85, refraction: 130, bezel: 30, shadow: "shadow-glass-thick" },
} as const;

type GlassProps = Omit<ComponentProps<typeof LiquiGlass>, "frost" | "refraction" | "bezel"> & {
  weight?: keyof typeof weights;
  /** Defaults to the tint that matches the weight. */
  tint?: "clear" | "regular" | "thick" | "media";
  /** Corner radius in px. Leave out for a capsule. */
  radius?: number;
};

/**
 * The only glass surface in the app. Use it for things that float: nav, hero search, sidebar,
 * menus, dialogs, toasts and controls over images. Never place one inside another.
 */
export function Glass({
  weight = "regular",
  tint = weight,
  radius = 999,
  className,
  contentClassName,
  style,
  ...props
}: GlassProps) {
  const { shadow, ...optics } = weights[weight];

  return (
    <LiquiGlass
      {...optics}
      radius={radius}
      corner="round"
      // The tint tokens already carry their own opacity, so the library must not scale it again.
      tintFloor={1}
      // The rim token draws the edge. The library's own shading leaves dark flecks on capsule ends.
      edgeShade={0}
      className={cn(shadow, className)}
      contentClassName={cn("border border-glass-rim", contentClassName)}
      style={
        {
          ...style,
          "--lq-tint": `var(--glass-${tint})`,
          "--lq-tint-deep": `var(--glass-${tint})`,
        } as CSSProperties
      }
      {...props}
    />
  );
}
