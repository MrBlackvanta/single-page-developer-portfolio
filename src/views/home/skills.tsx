import { Rings } from "@/components/effects";
import { skills } from "@/data";

export default function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      className="relative overflow-x-clip pb-20 md:pb-25 lg:pb-35"
    >
      <h2 id="skills-title" className="sr-only">
        Skills
      </h2>
      <Rings className="pointer-events-none absolute -right-86 bottom-4 text-white md:-right-83 md:bottom-9 lg:-right-60 lg:bottom-21" />
      <div className="relative v-container">
        <dl className="grid gap-y-6 border-y border-white py-10 text-center md:grid-cols-2 md:gap-y-13 md:border-b-0 md:pt-13 md:pb-0 md:text-left lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 lg:pt-18">
          {skills.map(({ name, years }) => (
            <div key={name}>
              <dt className="text-heading-sm text-white md:text-heading">
                {name}
              </dt>
              <dd className="mt-px md:mt-3.5 md:text-body">
                {years} Years Experience
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
