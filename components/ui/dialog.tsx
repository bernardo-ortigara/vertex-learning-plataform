"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactElement, ReactNode } from "react";
import { Glass } from "./glass";

type DialogProps = {
  trigger?: ReactElement;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  /** Buttons, right aligned. Wrap the ones that dismiss in DialogClose. */
  actions?: ReactNode;
  /** For decisions that cannot be undone. Clicking outside will not dismiss it. */
  alert?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const popupMotion =
  "transition-[scale,opacity,filter] duration-500 ease-spring " +
  "motion-safe:data-starting-style:scale-95 data-starting-style:opacity-0 motion-safe:data-starting-style:blur-sm " +
  "motion-safe:data-ending-style:scale-95 data-ending-style:opacity-0 motion-safe:data-ending-style:blur-sm " +
  "motion-reduce:duration-200 motion-reduce:ease-linear";

export function Dialog({
  trigger,
  title,
  description,
  children,
  actions,
  alert = false,
  open,
  onOpenChange,
}: DialogProps) {
  const Parts = alert ? AlertDialog : BaseDialog;

  return (
    <Parts.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Parts.Trigger render={trigger} />}
      <Parts.Portal>
        <Parts.Backdrop className="fixed inset-0 z-50 bg-scrim transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Parts.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4">
          <Parts.Popup
            render={
              <Glass
                weight="thick"
                radius={28}
                className={`w-full max-w-105 outline-none ${popupMotion}`}
                contentClassName="flex flex-col gap-6 p-6"
              />
            }
          >
            <div className="flex flex-col gap-2">
              <Parts.Title className="text-title-3">{title}</Parts.Title>
              {description && (
                <Parts.Description className="text-callout text-secondary">
                  {description}
                </Parts.Description>
              )}
            </div>
            {children}
            {actions && <div className="flex flex-wrap justify-end gap-2">{actions}</div>}
          </Parts.Popup>
        </Parts.Viewport>
      </Parts.Portal>
    </Parts.Root>
  );
}

/** Closes the surrounding dialog. Pass a Button as `render`. */
export function DialogClose({ render }: { render: ReactElement }) {
  return <BaseDialog.Close render={render} />;
}
