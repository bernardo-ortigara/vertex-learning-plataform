"use client";

import { Show, useUser, UserButton } from "@clerk/nextjs";
import posthog from "posthog-js";
import { Suspense, useEffect } from "react";
import { ButtonLink } from "../ui/button";

/**
 * Ties PostHog to the Clerk session. Clerk owns sign-in and sign-up, so this syncs with its session
 * (an external system): identify with the Clerk user id (never the email, which goes on the person),
 * and reset on the transition from signed in to signed out. The guards keep the header's two
 * instances (desktop and mobile) from repeating the call.
 */
function usePostHogIdentity() {
  const { isLoaded, isSignedIn, user } = useUser();
  const userId = isSignedIn ? user.id : null;
  const email = isSignedIn ? user.primaryEmailAddress?.emailAddress : undefined;
  const name = isSignedIn ? user.fullName : null;

  useEffect(() => {
    // No-op when PostHog isn't configured (init is skipped without a token).
    if (!isLoaded || !posthog.__loaded) return;
    const identified = posthog.get_property("$user_state") === "identified";

    if (userId) {
      if (!identified || posthog.get_distinct_id() !== userId) {
        posthog.identify(userId, {
          ...(email ? { email } : {}),
          ...(name ? { name } : {}),
        });
      }
    } else if (identified) {
      // Only out of an identified session, never on an anonymous page load.
      posthog.reset();
    }
  }, [isLoaded, userId, email, name]);
}

/** Sign-in controls, or the learner's account menu. Reads the session, so the page around it stays static. */
export function AccountControls({ compact = false }: { compact?: boolean }) {
  usePostHogIdentity();
  return (
    <div className="flex min-h-9 min-w-9 items-center">
      <Suspense>
        <Show when="signed-out">
          <ButtonLink href="/sign-in" variant="ghost">
            Sign in
          </ButtonLink>
          {/* On small screens, the sign-in page links to sign-up. */}
          {!compact && (
            <ButtonLink href="/sign-up" variant="ghost">
              Sign up
            </ButtonLink>
          )}
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </Suspense>
    </div>
  );
}
