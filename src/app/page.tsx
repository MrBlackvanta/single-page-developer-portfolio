import { PointerTracker } from "@/components/effects";
import { Contact, Hero, Projects, Skills } from "@/views/home";

export default function Home() {
  return (
    <main className="grow">
      <PointerTracker />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
