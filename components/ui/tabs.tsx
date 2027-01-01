"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TabsProps<Value extends string> = {
  label: string;
  /** 2 to 5 items. Add `content` when the tabs own their panels. */
  items: Array<{ value: Value; label: string; content?: ReactNode }>;
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  className?: string;
};

export function Tabs<Value extends string>({
  label,
  items,
  value,
  defaultValue = items[0]?.value,
  onValueChange,
  className,
}: TabsProps<Value>) {
  return (
    <BaseTabs.Root
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => onValueChange?.(next as Value)}
      className={className}
    >
      <BaseTabs.List
        aria-label={label}
        activateOnFocus
        className="relative isolate inline-flex h-(--control-md) items-center gap-0.5 rounded-full bg-sunken p-1"
      >
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.value}
            value={item.value}
            className={cn(
              "focus-ring relative flex h-(--control-sm) items-center rounded-full px-4 text-label whitespace-nowrap text-secondary transition-colors duration-150",
              "after:absolute after:-inset-x-px after:-inset-y-2 hover:text-primary data-active:text-primary",
            )}
          >
            {item.label}
          </BaseTabs.Tab>
        ))}
        {/* Drawn in CSS: the track is a flat fill, so there is nothing for real glass to refract. */}
        <BaseTabs.Indicator
          renderBeforeHydration
          className="absolute top-1 left-0 -z-10 h-(--control-sm) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full border border-glass-rim bg-glass-selected shadow-glass-clear transition-[translate,width] duration-430 ease-spring motion-reduce:transition-none"
        />
      </BaseTabs.List>
      {items.map(
        (item) =>
          item.content !== undefined && (
            <BaseTabs.Panel
              key={item.value}
              value={item.value}
              className="focus-ring mt-4 rounded-sm"
            >
              {item.content}
            </BaseTabs.Panel>
          ),
      )}
    </BaseTabs.Root>
  );
}
