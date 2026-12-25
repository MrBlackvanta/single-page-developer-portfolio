import { projects } from "@/data";
import ProjectCard from "./project-card";

export default function Projects() {
  return (
    <section
      aria-labelledby="projects-title"
      className="relative v-container pb-20 md:pb-25 lg:pb-35"
    >
      <div className="flex items-center justify-between">
        <h2
          id="projects-title"
          className="text-display-sm text-white md:text-display-md xl:text-display"
        >
          Projects
        </h2>
        <a href="#contact" className="v-link">
          Contact me
        </a>
      </div>
      <ul className="mt-10 grid gap-x-6 gap-y-10 md:mt-15 md:grid-cols-2 md:gap-y-15 lg:mt-20 lg:gap-x-8 lg:gap-y-17">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
