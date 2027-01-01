"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import type { ReactElement } from "react";
import { Glass } from "./glass";
import { Icon } from "./icon";

const popupMotion =
  "origin-(--transform-origin) outline-none transition-[scale,opacity] duration-430 ease-spring " +
  "motion-safe:data-starting-style:scale-95 data-starting-style:opacity-0 motion-safe:data-ending-style:scale-95 data-ending-style:opacity-0 " +
  "motion-reduce:duration-150 motion-reduce:ease-linear";

const itemClass =
  "flex min-h-9 cursor-default items-center gap-2 rounded-sm px-3 py-2 text-label text-primary outline-none select-none data-highlighted:bg-pressed data-disabled:text-disabled";

type MenuProps = {
  trigger: ReactElement;
  align?: "start" | "center" | "end";
} & (
  | { items: Array<{ label: string; onSelect: () => void; disabled?: boolean }>; options?: never }
  | {
      /** Single choice, with a check on the selected option. */
      options: Array<{ value: string; label: string }>;
      value: string;
      onValueChange: (value: string) => void;
      items?: never;
    }
);

export function Menu({ trigger, align = "end", ...props }: MenuProps) {
  return (
    <BaseMenu.Root modal={false}>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner align={align} sideOffset={8} className="z-50">
          <BaseMenu.Popup
            render={
              <Glass
                weight="thick"
                radius={14}
                className={popupMotion}
                contentClassName="flex min-w-55.5 flex-col gap-0.5 p-1.5"
              />
            }
          >
            {props.options ? (
              <BaseMenu.RadioGroup
                value={props.value}
                onValueChange={props.onValueChange}
                className="flex flex-col gap-0.5"
              >
                {props.options.map((option) => (
                  <BaseMenu.RadioItem
                    key={option.value}
                    value={option.value}
                    closeOnClick
                    className={itemClass}
                  >
                    <span className="flex-1">{option.label}</span>
                    <BaseMenu.RadioItemIndicator>
                      <Icon icon={Check} size={16} />
                    </BaseMenu.RadioItemIndicator>
                  </BaseMenu.RadioItem>
                ))}
              </BaseMenu.RadioGroup>
            ) : (
              props.items.map((item) => (
                <BaseMenu.Item
                  key={item.label}
                  disabled={item.disabled}
                  onClick={item.onSelect}
                  className={itemClass}
                >
                  {item.label}
                </BaseMenu.Item>
              ))
            )}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
