import type { LucideIcon, LucideProps } from "lucide-react";

type IconProps = Omit<LucideProps, "ref"> & { icon: LucideIcon; size?: number };

/** Lucide outline with the system's 1.75px stroke at every size. Hidden from assistive tech unless labelled. */
export function Icon({ icon: Glyph, size = 16, className = "", ...props }: IconProps) {
  return (
    <Glyph
      size={size}
      strokeWidth={1.75}
      absoluteStrokeWidth
      className={`shrink-0 ${className}`}
      {...props}
    />
  );
}
