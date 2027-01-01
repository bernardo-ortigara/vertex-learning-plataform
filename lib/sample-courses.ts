import type { CoverGradient } from "@/components/ui/cover-art";

type SampleCourse = {
  slug: string;
  title: string;
  summary: string;
  level: string;
  duration: string;
  moduleCount: number;
  gradient: CoverGradient;
};

/** Sample content from the homepage reference. Replace it with the Sanity fetch once the Studio exists. */
export const sampleCourses: SampleCourse[] = [
  {
    slug: "nextjs-for-production",
    title: "Next.js for Production",
    summary: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    moduleCount: 12,
    gradient: "midnight",
  },
  {
    slug: "docker-essentials",
    title: "Docker Essentials",
    summary: "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    moduleCount: 8,
    gradient: "sky",
  },
  {
    slug: "typescript-deep-dive",
    title: "TypeScript Deep Dive",
    summary: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    moduleCount: 10,
    gradient: "blue",
  },
];
