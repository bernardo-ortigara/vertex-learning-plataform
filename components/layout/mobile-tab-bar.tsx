import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Glass } from "../ui/glass";

type MobileTabBarProps = {
  /** Icons are 22px. */
  items: Array<{ href: string; label: string; icon: ReactNode; current?: boolean }>;
  /**
   * Position it here, for example
   * "fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 md:hidden".
   */
  className?: string;
};

export function MobileTabBar({ items, className }: MobileTabBarProps) {
  return (
    <nav aria-label="Main" className={className}>
      {/* The thick tint keeps labels readable over scrolling content. */}
      <Glass tint="thick" contentClassName="flex h-16 items-center gap-0.5 px-1.5">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={item.current ? "page" : undefined}
            className={cn(
              "focus-ring flex h-13 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-caption transition-colors duration-150 active:bg-pressed",
              item.current ? "bg-hover text-accent" : "text-secondary",
            )}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </Glass>
    </nav>
  );
}
