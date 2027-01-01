import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "../ui/icon";

/** Optional callout in lesson notes. One per lesson. */
export function ProTip({ children }: { children: ReactNode }) {
  return (
    <aside className="flex items-start gap-3 rounded-md bg-sunken py-4 pr-5 pl-4">
      <Icon icon={Lightbulb} size={20} className="text-accent" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-label">Pro tip</p>
        <div className="text-callout">{children}</div>
      </div>
    </aside>
  );
}
