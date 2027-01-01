"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { OutlineSheet } from "@/components/course/outline-sheet";
import type { OutlineModule } from "@/components/course/course-outline";
import { SortMenu } from "@/components/search/sort-menu";
import { SortSheet } from "@/components/search/sort-sheet";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose } from "@/components/ui/dialog";
import { FilterChip } from "@/components/ui/filter-chip";
import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { ToastProvider, useToast } from "@/components/ui/toast";

const sortOptions = [
  { value: "relevant", label: "Most relevant" },
  { value: "newest", label: "Newest" },
  { value: "shortest", label: "Shortest clip" },
];

export function SortDemo() {
  const [sort, setSort] = useState("relevant");
  return (
    <>
      <SortMenu options={sortOptions} value={sort} onValueChange={setSort} />
      <SortSheet options={sortOptions} value={sort} onValueChange={setSort} />
    </>
  );
}

export function TabsDemo() {
  return (
    <Tabs
      label="Result type"
      items={[
        { value: "all", label: "All" },
        { value: "videos", label: "Videos" },
        { value: "lessons", label: "Lessons" },
      ]}
    />
  );
}

export function FilterDemo() {
  const [selected, setSelected] = useState(["Frontend"]);
  return ["Frontend", "Backend", "Design"].map((name) => (
    <FilterChip
      key={name}
      selected={selected.includes(name)}
      onClick={() =>
        setSelected((now) =>
          now.includes(name) ? now.filter((item) => item !== name) : [...now, name],
        )
      }
    >
      {name}
    </FilterChip>
  ));
}

export function DialogDemo() {
  return (
    <Dialog
      alert
      trigger={<Button variant="glass">Reset progress</Button>}
      title="Reset progress in this course?"
      description="All 6 completed lessons will be marked as not started. This cannot be undone."
      actions={
        <>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <DialogClose render={<Button>Reset progress</Button>} />
        </>
      }
    />
  );
}

function ToastButtons() {
  const show = useToast();
  return (
    <>
      <Button variant="glass" onClick={() => show("success", "Lesson marked as complete")}>
        Success
      </Button>
      <Button variant="glass" onClick={() => show("error", "Progress was not saved. Try again.")}>
        Error
      </Button>
      <Button variant="glass" onClick={() => show("info", "Resuming from 12:48")}>
        Info
      </Button>
    </>
  );
}

export function ToastDemo() {
  return (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  );
}

export function OutlineDemo({
  modules,
  currentLessonId,
}: {
  modules: OutlineModule[];
  currentLessonId: string;
}) {
  return (
    <OutlineSheet
      title="Next.js Foundations"
      completed={6}
      total={24}
      modules={modules}
      firstModuleNumber={5}
      currentLessonId={currentLessonId}
      trigger={
        <Button variant="glass" size="lg" trailingIcon={<Icon icon={ChevronDown} size={16} />}>
          Course outline, 6 of 24 lessons
        </Button>
      }
    />
  );
}
