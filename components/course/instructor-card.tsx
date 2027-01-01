import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar } from "../ui/avatar";
import { Icon } from "../ui/icon";

type InstructorCardProps = { href: string; name: string; expertise: string; photo?: ReactNode };

/** Opens the instructor's page. */
export function InstructorCard({ href, name, expertise, photo }: InstructorCardProps) {
  return (
    <Link
      href={href}
      className="focus-ring flex items-center gap-4 rounded-lg border border-subtle bg-surface py-4 pr-5 pl-4 transition-[border-color,box-shadow] duration-150 hover:border-strong hover:shadow-raised"
    >
      <Avatar name={name} size="lg" image={photo} decorative />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-headline">{name}</span>
        <span className="text-callout text-secondary">{expertise}</span>
      </span>
      <Icon icon={ChevronRight} size={16} className="text-secondary" />
    </Link>
  );
}
