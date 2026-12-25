import type { Project } from "@/data";
import { toSrcSet } from "@/lib";

export default function ProjectCard({
  title,
  tags,
  website,
  code,
  thumbnail,
}: Project) {
  const links = [
    { label: "View project", href: website },
    { label: "View code", href: code },
  ];

  return (
    <article className="group/card relative">
      <img
        src={thumbnail.images[0].src}
        srcSet={toSrcSet(thumbnail.images)}
        sizes="(min-width: 64rem) 540px, (min-width: 48rem) calc(50vw - 44px), calc(100vw - 32px)"
        width={540}
        height={400}
        alt={thumbnail.alt}
        loading="lazy"
        className="aspect-27/20 w-full"
      />
      <h3 className="mt-5 text-title text-white uppercase">{title}</h3>
      <ul className="mt-1.5 flex flex-wrap gap-x-4 text-body md:mt-2">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="mt-5 flex gap-x-8 hoverable:absolute hoverable:inset-x-0 hoverable:top-0 hoverable:mt-0 hoverable:aspect-27/20 hoverable:flex-col hoverable:items-center hoverable:justify-center hoverable:gap-y-12 hoverable:bg-black/75 hoverable:opacity-0 hoverable:transition-opacity hoverable:group-focus-within/card:opacity-100 hoverable:group-hover/card:opacity-100">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="v-link"
          >
            {label}
            <span className="sr-only">: {title}</span>
          </a>
        ))}
      </div>
    </article>
  );
}
