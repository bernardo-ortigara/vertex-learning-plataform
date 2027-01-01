import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type FilterChipProps = Omit<ComponentProps<"button">, "aria-pressed"> & { selected?: boolean };

export function FilterChip({ selected = false, className, children, ...props }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "focus-ring relative inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-label whitespace-nowrap",
        "transition-[background-color,scale] duration-150 after:absolute after:-inset-1.5 active:scale-[0.97] active:duration-100 motion-reduce:active:scale-100",
        selected
          ? "bg-accent text-on-accent hover:bg-accent-hover"
          : "border border-strong bg-surface text-primary hover:bg-linear-to-r hover:from-(--bg-hover) hover:to-(--bg-hover)",
        className,
      )}
      {...props}
    >
      {selected && <Icon icon={Check} size={14} />}
      {children}
    </button>
  );
}
