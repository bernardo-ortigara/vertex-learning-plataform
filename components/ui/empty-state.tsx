import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type EmptyStateProps = {
  title: string;
  description: string;
  /** Always offer a next step, such as the full catalog. */
  action: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  icon = <Icon icon={Search} size={28} />,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-120 flex-col items-center gap-5 px-6 py-12 text-center",
        className,
      )}
    >
      <span className="text-secondary">{icon}</span>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-title-3">{title}</h2>
        <p className="text-callout text-secondary">{description}</p>
      </div>
      {action}
    </div>
  );
}
