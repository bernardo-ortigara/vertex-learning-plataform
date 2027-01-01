import { Bell } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Glass } from "../ui/glass";
import { Icon } from "../ui/icon";
import { IconButton } from "../ui/icon-button";
import { Logo } from "../ui/logo";
import { SearchField } from "../ui/search-field";

type NavBarProps = {
  links: Array<{ href: string; label: string; current?: boolean }>;
  /** Leave out on pages with a hero search. */
  searchAction?: string;
  /** The avatar, or the sign-in controls when signed out. */
  account: ReactNode;
  /** Position it here, for example "sticky top-4 z-40". */
  className?: string;
};

/** Desktop navigation. Use MobileTopBar and MobileTabBar on small screens. */
export function NavBar({ links, searchAction, account, className }: NavBarProps) {
  return (
    <Glass
      className={cn("mx-auto w-full max-w-280", className)}
      contentClassName="flex h-14 items-center justify-between gap-4 pr-3 pl-5"
    >
      <div className="flex items-center gap-6">
        <Link href="/" aria-label="Vertex home" className="focus-ring flex rounded-xs">
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.current ? "page" : undefined}
              className={cn(
                "focus-ring relative flex h-8 items-center rounded-full px-3 text-label whitespace-nowrap transition-colors duration-150 after:absolute after:inset-x-0 after:-inset-y-1.5",
                link.current
                  ? "bg-pressed text-primary"
                  : "text-secondary hover:bg-hover hover:text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex min-w-0 items-center gap-2">
        {searchAction && (
          <SearchField size="compact" action={searchAction} className="min-w-0 shrink" />
        )}
        <IconButton aria-label="Notifications">
          <Icon icon={Bell} size={18} />
        </IconButton>
        {account}
      </div>
    </Glass>
  );
}
