import { ChevronRight, Code, Download, FileText, Link as LinkIcon } from "lucide-react";
import { Icon } from "../ui/icon";

const typeIcons = { document: FileText, link: LinkIcon, code: Code, download: Download };

type ResourceRowProps = {
  href: string;
  type: keyof typeof typeIcons;
  title: string;
  description?: string;
};

/** Opens the resource in a new tab. */
export function ResourceRow({ href, type, title, description }: ResourceRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring flex items-center gap-3 rounded-md border border-subtle bg-surface py-3 pr-4 pl-3 hover:bg-linear-to-r hover:from-(--bg-hover) hover:to-(--bg-hover)"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-sunken">
        <Icon icon={typeIcons[type]} size={18} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-label">{title}</span>
        {description && <span className="text-footnote text-secondary">{description}</span>}
      </span>
      <span className="sr-only">(opens in a new tab)</span>
      <Icon icon={ChevronRight} size={16} className="text-secondary" />
    </a>
  );
}
