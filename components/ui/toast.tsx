"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { ReactNode } from "react";
import { Glass } from "./glass";
import { Icon } from "./icon";

export type ToastType = "success" | "error" | "info";

const icons = {
  success: <Icon icon={CircleCheck} size={18} className="text-success" />,
  error: <Icon icon={CircleAlert} size={18} className="text-danger" />,
  info: <Icon icon={Info} size={18} className="text-primary" />,
};

/** Wrap the app once. Toasts leave after 5 seconds and wait while hovered. */
export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <BaseToast.Provider timeout={5000}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="pointer-events-none fixed inset-x-4 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-60 flex flex-col items-center gap-2 md:bottom-6">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export function useToast() {
  const { add } = BaseToast.useToastManager();
  return (type: ToastType, message: string) =>
    add({ type, title: message, priority: type === "error" ? "high" : "low" });
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();

  return toasts.map((toast) => (
    <BaseToast.Root
      key={toast.id}
      toast={toast}
      swipeDirection="down"
      render={
        <ToastSurface className="pointer-events-auto max-w-full [translate:0_var(--toast-swipe-movement-y,0px)] transition-[translate,scale,opacity] duration-430 ease-spring motion-safe:data-ending-style:scale-95 data-ending-style:opacity-0 data-limited:hidden motion-safe:data-starting-style:[translate:0_1.5rem] motion-safe:data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:duration-150 motion-reduce:ease-linear" />
      }
    >
      {icons[(toast.type as ToastType) ?? "info"]}
      <BaseToast.Title render={<p className="text-label" />} />
    </BaseToast.Root>
  ));
}

function ToastSurface(props: React.ComponentProps<typeof Glass>) {
  return (
    <Glass
      weight="thick"
      contentClassName="flex items-center gap-2.5 py-3 pr-5 pl-4"
      {...props}
    />
  );
}
