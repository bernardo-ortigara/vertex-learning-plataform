import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { Backdrop } from "@/components/ui/backdrop";

export const metadata: Metadata = { title: "Sign up" };

export default function SignUpPage() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Backdrop fade className="absolute inset-x-0 top-0 -z-10 h-180" />
      <SiteHeader />
      {/* The bottom padding clears the mobile tab bar. */}
      <main className="flex flex-1 items-center justify-center px-4 pt-12 pb-[calc(8rem+env(safe-area-inset-bottom))] md:pb-12">
        <Suspense>
          <SignUp />
        </Suspense>
      </main>
    </div>
  );
}
