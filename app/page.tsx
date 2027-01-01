import { Backdrop } from "@/components/ui/backdrop";
import { Logo } from "@/components/ui/logo";

// Placeholder until the home page design is provided.
export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <Backdrop fade className="absolute inset-x-0 top-0 -z-10 h-130" />
      <Logo />
      <h1 className="text-title-2 md:text-title-1">Learn from the right moment</h1>
    </main>
  );
}
