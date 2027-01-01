import { Bell } from "lucide-react";
import Link from "next/link";
import { Avatar } from "../ui/avatar";
import { Glass } from "../ui/glass";
import { Icon } from "../ui/icon";
import { IconButton } from "../ui/icon-button";
import { Logo } from "../ui/logo";

export function MobileTopBar({ userName, className }: { userName: string; className?: string }) {
  return (
    <Glass
      className={className}
      contentClassName="flex h-14 items-center justify-between pr-2 pl-5"
    >
      <Link href="/" aria-label="Vertex home" className="hit-area focus-ring flex rounded-xs">
        <Logo />
      </Link>
      <div className="flex items-center gap-1">
        <IconButton size="lg" aria-label="Notifications">
          <Icon icon={Bell} size={18} />
        </IconButton>
        <Avatar name={userName} />
      </div>
    </Glass>
  );
}
