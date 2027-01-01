import { BookOpen, Layers, Search } from "lucide-react";
import { Icon } from "../ui/icon";
import { AccountControls } from "./account-controls";
import { MobileTabBar } from "./mobile-tab-bar";
import { MobileTopBar } from "./mobile-top-bar";
import { NavBar } from "./nav-bar";

type SiteHeaderProps = {
  /** The section this page belongs to. Leave out on the homepage. */
  current?: "courses" | "search" | "my-learning";
  /** Adds the compact search to the desktop nav. Leave out on pages with a hero search. */
  searchAction?: string;
};

/** Site navigation for every screen size. On mobile, leave room for the tab bar at the end of the page. */
export function SiteHeader({ current, searchAction }: SiteHeaderProps) {
  const courses = { href: "/courses", label: "Courses", current: current === "courses" };
  const search = { href: "/search", label: "Search", current: current === "search" };
  const myLearning = {
    href: "/my-learning",
    label: "My Learning",
    current: current === "my-learning",
  };

  return (
    <>
      <header className="sticky top-4 z-40 mt-4 px-4">
        <div className="hidden md:block">
          <NavBar
            links={[courses, myLearning]}
            searchAction={searchAction}
            account={<AccountControls />}
          />
        </div>
        <div className="md:hidden">
          <MobileTopBar account={<AccountControls compact />} />
        </div>
      </header>
      <MobileTabBar
        className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 md:hidden"
        items={[
          { ...courses, icon: <Icon icon={Layers} size={22} /> },
          { ...search, icon: <Icon icon={Search} size={22} /> },
          { ...myLearning, icon: <Icon icon={BookOpen} size={22} /> },
        ]}
      />
    </>
  );
}
