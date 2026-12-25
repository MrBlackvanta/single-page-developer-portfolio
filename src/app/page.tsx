import { PointerTracker } from "@/components/effects";
import { Hero, Projects, Skills } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <PointerTracker />
      <Hero />
      <Skills />
      <Projects />
    </main>
  );
}
