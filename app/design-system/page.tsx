import { Bell, BookOpen, Layers, Play, Search } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CourseCard } from "@/components/course/course-card";
import type { OutlineModule } from "@/components/course/course-outline";
import { CourseSidebar } from "@/components/course/course-sidebar";
import { InstructorCard } from "@/components/course/instructor-card";
import { LessonRow } from "@/components/course/lesson-row";
import { ModuleHeader } from "@/components/course/module-header";
import { OutcomeCard } from "@/components/course/outcome-card";
import { ProTip } from "@/components/course/pro-tip";
import { ResourceRow } from "@/components/course/resource-row";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { MobileTopBar } from "@/components/layout/mobile-top-bar";
import { NavBar } from "@/components/layout/nav-bar";
import { LessonResultCard } from "@/components/search/lesson-result-card";
import { VideoResultCard } from "@/components/search/video-result-card";
import { Avatar } from "@/components/ui/avatar";
import { Backdrop } from "@/components/ui/backdrop";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { CompletionMark } from "@/components/ui/completion-mark";
import { CoverArt } from "@/components/ui/cover-art";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { Logo } from "@/components/ui/logo";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SearchField } from "@/components/ui/search-field";
import { TextField } from "@/components/ui/text-field";
import { DialogDemo, FilterDemo, OutlineDemo, SortDemo, TabsDemo, ToastDemo } from "./demos";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

// Sample content from the Figma file. It is for this page only.
const modules: OutlineModule[] = [
  {
    id: "m5",
    title: "Data Fetching and Caching",
    lessons: [
      { id: "l1", href: "#", title: "Caching a fetch request", durationSeconds: 760, status: "completed" },
      { id: "l2", href: "#", title: "Revalidating data", durationSeconds: 555, status: "in-progress" },
      { id: "l3", href: "#", title: "Streaming with Suspense", durationSeconds: 842, status: "not-started" },
      { id: "l4", href: "#", title: "Handling errors", durationSeconds: 517, status: "not-started" },
    ],
  },
  {
    id: "m6",
    title: "Forms and Mutations",
    lessons: [
      { id: "l5", href: "#", title: "Server actions", durationSeconds: 611, status: "not-started" },
    ],
  },
];

const videoResult = {
  href: "#",
  title: "Caching a fetch request",
  description: "How the cache option changes when a request is reused between renders.",
  course: "Next.js Foundations",
  lessonLabel: "Lesson 5.1 in Data Fetching and Caching",
  startSeconds: 768,
  clipSeconds: 252,
  gradient: "midnight" as const,
};

const lessonResult = {
  href: "#",
  title: "Data Fetching and Caching",
  description: "When data is fetched, where it is stored and how to refresh it.",
  course: "Next.js Foundations",
  lessonLabel: "Lesson 5.1 in Data Fetching and Caching",
  keyPoints: [
    "Choose between static and dynamic rendering",
    "Revalidate on a schedule or on demand",
    "Avoid duplicate requests in one render",
  ],
};

const course = {
  href: "#",
  title: "Next.js Foundations",
  summary: "Routing, server components and data fetching, from first page to production.",
  duration: "6h 40m",
  moduleCount: 8,
  instructorName: "Maya Lindqvist",
  price: "$49",
};

const typeStyles = [
  ["text-display", "Find the exact second"],
  ["text-title-1", "Learn from the right moment"],
  ["text-title-2", "Data Fetching and Caching"],
  ["text-title-3", "Caching a fetch request"],
  ["text-headline", "Forms and Mutations"],
  ["text-body", "Lesson notes are set here, with enough leading to read for a long time."],
  ["text-callout", "Card descriptions and interface copy."],
  ["text-label", "Watch from 12:48"],
  ["text-footnote", "Lesson 5.1 in Data Fetching and Caching"],
  ["text-caption", "Free preview"],
  ["text-timestamp font-mono", "12:48 / 01:04:20"],
];

const colorTokens = [
  "--bg-canvas", "--bg-surface", "--bg-sunken", "--bg-hover", "--bg-pressed", "--bg-scrim",
  "--text-primary", "--text-secondary", "--text-disabled", "--text-accent",
  "--accent-default", "--accent-hover", "--accent-pressed", "--accent-subtle",
  "--border-subtle", "--border-strong", "--border-focus",
  "--glass-clear", "--glass-regular", "--glass-thick", "--glass-media", "--glass-rim",
  "--status-success", "--status-danger", "--status-warning",
  "--backdrop-soft", "--backdrop-strong", "--backdrop-accent",
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-title-3">{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}

/** Gives glass something to refract. */
function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden rounded-lg p-4 md:p-10">
      <Backdrop className="absolute inset-0 -z-10" />
      {children}
    </div>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex w-full max-w-300 flex-col gap-12 px-4 py-16">
      <h1 className="text-title-2 md:text-title-1">Vertex design system</h1>

      <Section title="Color">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {colorTokens.map((token) => (
            <li key={token} className="flex flex-col gap-1.5 text-caption">
              <span
                className="h-12 rounded-sm border border-subtle"
                style={{ background: `var(${token})` }}
              />
              {token.slice(2)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        {typeStyles.map(([className, sample]) => (
          <p key={className} className={className}>
            {sample}
          </p>
        ))}
      </Section>

      <Section title="Button">
        <Stage>
          <div className="flex flex-col gap-4">
            {(["md", "lg"] as const).map((size) => (
              <Row key={size}>
                {(["primary", "glass", "ghost"] as const).map((variant) => (
                  <Row key={variant}>
                    <Button variant={variant} size={size}>
                      Button
                    </Button>
                    <Button variant={variant} size={size} disabled>
                      Disabled
                    </Button>
                  </Row>
                ))}
                <Button size={size} leadingIcon={<Icon icon={Play} />}>
                  With icon
                </Button>
              </Row>
            ))}
          </div>
        </Stage>
      </Section>

      <Section title="Icon button">
        <Stage>
          <Row>
            {(["glass", "ghost"] as const).map((variant) => (
              <Row key={variant}>
                <IconButton variant={variant} aria-label="Notifications">
                  <Icon icon={Bell} size={18} />
                </IconButton>
                <IconButton variant={variant} aria-label="Notifications" disabled>
                  <Icon icon={Bell} size={18} />
                </IconButton>
              </Row>
            ))}
          </Row>
        </Stage>
      </Section>

      <Section title="Search field">
        <Stage>
          <div className="flex flex-col items-center gap-4">
            <SearchField action="/design-system" />
            <SearchField action="/design-system" defaultValue="how do I cache a fetch request" />
          </div>
        </Stage>
        <Row>
          <SearchField size="compact" action="/design-system" />
          <SearchField size="compact" action="/design-system" defaultValue="caching" />
        </Row>
      </Section>

      <Section title="Text field">
        <div className="flex flex-wrap gap-6">
          <TextField label="Email" placeholder="you@example.com" help="We only use this to sign you in" />
          <TextField label="Email" defaultValue="you@example" error="Enter a complete email address" />
          <TextField label="Email" placeholder="you@example.com" help="We only use this to sign you in" disabled />
        </div>
      </Section>

      <Section title="Tabs and filter chips">
        <Row>
          <TabsDemo />
        </Row>
        <Row>
          <FilterDemo />
        </Row>
      </Section>

      <Section title="Badge, avatar, completion mark">
        <Row>
          <Badge>Neutral</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="outline">Outline</Badge>
          <Avatar name="Maya Lindqvist" size="sm" />
          <Avatar name="Maya Lindqvist" />
          <Avatar name="Maya Lindqvist" size="lg" />
          <CompletionMark status="not-started" />
          <CompletionMark status="in-progress" />
          <CompletionMark status="completed" />
          <Logo />
        </Row>
      </Section>

      <Section title="Progress bar">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {[0, 25, 50, 75, 100].map((value) => (
            <ProgressBar key={value} value={value} max={100} label={`Example at ${value}%`} />
          ))}
        </div>
      </Section>

      <Section title="Cover art">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {(["blue", "sky", "midnight", "silver"] as const).map((gradient) => (
            <CoverArt key={gradient} gradient={gradient} className="rounded-md" />
          ))}
        </div>
      </Section>

      <Section title="Nav bar">
        <div className="hidden md:block">
          <Stage>
            <NavBar
              links={[
                { href: "#", label: "Catalog", current: true },
                { href: "#", label: "My Learning" },
              ]}
              searchAction="/design-system"
              account={<Avatar name="Maya Lindqvist" />}
            />
          </Stage>
        </div>
        <div className="mx-auto w-full max-w-97.5">
          <Stage>
            <div className="flex flex-col gap-6">
              <MobileTopBar account={<Avatar name="Maya Lindqvist" />} />
              <MobileTabBar
                items={[
                  { href: "#", label: "Catalog", icon: <Icon icon={Layers} size={22} />, current: true },
                  { href: "#", label: "Search", icon: <Icon icon={Search} size={22} /> },
                  { href: "#", label: "My Learning", icon: <Icon icon={BookOpen} size={22} /> },
                ]}
              />
            </div>
          </Stage>
        </div>
      </Section>

      <Section title="Course card">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CourseCard {...course} popular />
          <CourseCard {...course} gradient="sky" progress={{ completed: 6, total: 24 }} />
        </div>
      </Section>

      <Section title="Search results, desktop">
        <div className="flex w-full max-w-200 flex-col gap-3">
          <VideoResultCard {...videoResult} />
          <LessonResultCard {...lessonResult} />
        </div>
      </Section>

      <Section title="Search results, mobile">
        <div className="flex w-full max-w-89.5 flex-col gap-3">
          <VideoResultCard {...videoResult} />
          <LessonResultCard {...lessonResult} />
        </div>
      </Section>

      <Section title="Lesson row and module header">
        <div className="grid gap-6 md:grid-cols-2">
          {(["default", "touch"] as const).map((size) => (
            <div key={size} className="max-w-89.5">
              <ModuleHeader number={5} title="Data Fetching and Caching" completed={3} total={6} />
              <LessonRow size={size} href="#" number="5.1" title="Caching a fetch request" durationSeconds={760} status="not-started" />
              <LessonRow size={size} href="#" number="5.1" title="Caching a fetch request" durationSeconds={760} status="in-progress" current />
              <LessonRow size={size} href="#" number="5.1" title="Caching a fetch request" durationSeconds={760} status="completed" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Course sidebar">
        <Stage>
          <CourseSidebar
            className="mx-auto"
            title="Next.js Foundations"
            completed={6}
            total={24}
            modules={modules}
            firstModuleNumber={5}
            currentLessonId="l2"
          />
        </Stage>
      </Section>

      <Section title="Lesson and course details">
        <div className="grid gap-4 md:grid-cols-2">
          <ResourceRow href="#" type="document" title="Caching cheat sheet" description="One page summary of every cache option" />
          <InstructorCard href="#" name="Maya Lindqvist" expertise="Frontend architecture" />
          <OutcomeCard
            icon={<Icon icon={Layers} size={24} />}
            title="Structure a real app"
            description="Organise routes, layouts and shared state so the project stays easy to change."
          />
          <div>
            <ProTip>
              Name the cache tag after the content type. One call can then refresh every page that uses it.
            </ProTip>
          </div>
        </div>
      </Section>

      <Section title="Menu, sheets, dialog and toast">
        <Stage>
          <div className="flex flex-col gap-4">
            <Row>
              <SortDemo />
              <OutlineDemo modules={modules} currentLessonId="l2" />
            </Row>
            <Row>
              <DialogDemo />
              <ToastDemo />
            </Row>
          </div>
        </Stage>
      </Section>

      <Section title="Empty state">
        <EmptyState
          title="No lessons match that search"
          description="Try fewer words, or browse every course in the catalog."
          action={<ButtonLink href="#">Browse the catalog</ButtonLink>}
        />
      </Section>
    </main>
  );
}
