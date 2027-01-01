"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import { Icon } from "../ui/icon";
import { Menu } from "../ui/menu";

export type SortProps = {
  options: Array<{ value: string; label: string }>;
  value: string;
  onValueChange: (value: string) => void;
};

/** Desktop sort control. Use SortSheet on small screens. */
export function SortMenu({ options, value, onValueChange }: SortProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <Menu
      options={options}
      value={value}
      onValueChange={onValueChange}
      trigger={
        <Button variant="glass" trailingIcon={<Icon icon={ChevronDown} size={16} />}>
          <span className="sr-only">Sort by </span>
          {selected?.label}
        </Button>
      }
    />
  );
}
