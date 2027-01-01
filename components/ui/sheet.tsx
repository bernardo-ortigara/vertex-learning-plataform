"use client";

import { Drawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Glass } from "./glass";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";

type SheetProps = {
  trigger: ReactElement;
  title: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Mobile bottom sheet. Follows the finger and dismisses on a downward swipe. */
export function Sheet({ trigger, title, children, open, onOpenChange }: SheetProps) {
  return (
    <Drawer.Root swipeDirection="down" open={open} onOpenChange={onOpenChange}>
      <Drawer.Trigger render={trigger} />
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-scrim opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end overflow-hidden">
          <Drawer.Popup
            render={
              <Glass
                weight="thick"
                radius={28}
                // The sheet runs 48px past the screen, which hides its lower corners and the spring's overshoot.
                className={
                  "-mb-12 w-full outline-none [transform:translateY(var(--drawer-swipe-movement-y,0px))] " +
                  "transition-transform duration-400 ease-spring-sheet data-swiping:duration-0 data-swiping:select-none " +
                  "data-starting-style:[transform:translateY(100%)] data-ending-style:[transform:translateY(100%)] " +
                  "motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:ease-linear " +
                  "motion-reduce:data-starting-style:opacity-0 motion-reduce:data-starting-style:[transform:none] " +
                  "motion-reduce:data-ending-style:opacity-0 motion-reduce:data-ending-style:[transform:none]"
                }
                contentClassName="flex max-h-[calc(85dvh+3rem)] flex-col gap-3 px-4 pt-2 pb-12"
              />
            }
          >
            <div aria-hidden className="mx-auto h-1.25 w-9 shrink-0 rounded-full bg-grabber" />
            <div className="flex h-11 shrink-0 items-center justify-between">
              <Drawer.Title className="text-title-3">{title}</Drawer.Title>
              <Drawer.Close
                render={
                  <IconButton size="lg" aria-label="Close">
                    <Icon icon={X} size={18} />
                  </IconButton>
                }
              />
            </div>
            <Drawer.Content className="-mx-1 flex min-h-0 flex-col gap-3 overflow-y-auto overscroll-contain px-1 pb-[calc(2rem+env(safe-area-inset-bottom))]">
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
