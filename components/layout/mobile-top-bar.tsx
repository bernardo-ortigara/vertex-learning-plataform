import { Bell } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Glass } from "../ui/glass";
import { Icon } from "../ui/icon";
import { IconButton } from "../ui/icon-button";
import { Logo } from "../ui/logo";

type MobileTopBarProps = {
  /** The avatar, or the sign-in controls when signed out. */
  account: ReactNode;
  className?: string;
};

export function MobileTopBar({ account, className }: MobileTopBarProps) {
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
        {account}
      </div>
    </Glass>
  );
}
