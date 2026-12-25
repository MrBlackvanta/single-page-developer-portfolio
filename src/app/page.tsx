import { PointerTracker } from "@/components/effects";
import { Hero } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <PointerTracker />
      <Hero />
    </main>
  );
}
