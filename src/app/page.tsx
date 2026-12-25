import { PointerTracker } from "@/components/effects";
import { Hero, Skills } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <PointerTracker />
      <Hero />
      <Skills />
    </main>
  );
}
