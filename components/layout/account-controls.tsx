import { Show, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { ButtonLink } from "../ui/button";

/** Sign-in controls, or the learner's account menu. Reads the session, so the page around it stays static. */
export function AccountControls({ compact = false }: { compact?: boolean }) {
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
