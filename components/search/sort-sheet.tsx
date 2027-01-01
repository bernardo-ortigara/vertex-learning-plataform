"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Check, SlidersHorizontal } from "lucide-react";
import { Icon } from "../ui/icon";
import { IconButton } from "../ui/icon-button";
import { Sheet } from "../ui/sheet";
import type { SortProps } from "./sort-menu";

/** Mobile sort control. */
export function SortSheet({ options, value, onValueChange }: SortProps) {
  return (
    <Sheet
      title="Sort by"
      trigger={
        <IconButton variant="glass" size="lg" aria-label="Sort results">
          <Icon icon={SlidersHorizontal} size={18} />
        </IconButton>
      }
    >
      <RadioGroup
        aria-label="Sort by"
        value={value}
        onValueChange={(next) => onValueChange(next as string)}
        className="flex flex-col gap-0.5"
      >
        {options.map((option) => (
          <Radio.Root
            key={option.value}
            value={option.value}
            className="focus-ring flex h-12 items-center gap-2 rounded-sm px-3 text-label active:bg-pressed"
          >
            <span className="flex-1">{option.label}</span>
            <Radio.Indicator>
              <Icon icon={Check} size={16} />
            </Radio.Indicator>
          </Radio.Root>
        ))}
      </RadioGroup>
    </Sheet>
  );
}
