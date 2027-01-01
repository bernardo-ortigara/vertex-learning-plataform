"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useState } from "react";
import { getVideoEmbedUrl, parseStartSeconds } from "@/lib/video-embed";

type LessonVideoProps = { videoUrl: string; title: string };

/** The provider's own player. `?t=95` in the page URL starts it at 95 seconds. */
export function LessonVideo(props: LessonVideoProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-sunken">
      {/* The start time is only known in the browser, so the rest of the page is prerendered without it. */}
      <Suspense fallback={null}>
        <Player {...props} />
      </Suspense>
    </div>
  );
}

function Player({ videoUrl, title }: LessonVideoProps) {
  const startSeconds = parseStartSeconds(useSearchParams().get("t"));
  const src = getVideoEmbedUrl(videoUrl, startSeconds);
  const [resetCount, setResetCount] = useState(0);

  // Next.js keeps the last few pages mounted but hidden. A new iframe stops the video playing on there.
  useLayoutEffect(() => () => setResetCount((count) => count + 1), []);

  if (!src) {
    return (
      <p className="flex size-full items-center justify-center p-6 text-center text-callout text-secondary">
        This video isn&apos;t available right now.
      </p>
    );
  }

  return (
    <iframe
      // Replacing the iframe, rather than changing its src, keeps the Back button working.
      key={`${resetCount}:${src}`}
      src={src}
      title={`Video: ${title}`}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      // YouTube refuses to play without a referrer.
      referrerPolicy="strict-origin-when-cross-origin"
      className="absolute inset-0 size-full"
    />
  );
}
