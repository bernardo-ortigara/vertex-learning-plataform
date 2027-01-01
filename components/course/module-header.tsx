import { ChevronDown } from "lucide-react";
import { formatCount } from "@/lib/format-course";
import { Icon } from "../ui/icon";

type ModuleHeaderProps = {
  /** Derived from order. */
  number: number;
  title: string;
  /** Leave out when there is no progress to show. */
  completed?: number;
  total: number;
};

/** Contents of a collapsible module heading. CourseOutline supplies the button around it. */
export function ModuleHeader({ number, title, completed, total }: ModuleHeaderProps) {
  return (
    <span className="flex w-full items-center gap-2 px-3 pt-3 pb-2 text-left">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-footnote text-secondary">Module {number}</span>
        <span className="text-headline text-primary">{title}</span>
      </span>
      <span className="text-footnote whitespace-nowrap text-secondary">
        {completed === undefined ? formatCount(total, "lesson") : `${completed} of ${total}`}
      </span>
      <Icon icon={ChevronDown} size={16} className="text-secondary" />
    </span>
  );
}
