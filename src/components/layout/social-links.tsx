import { profiles } from "@/data";

export default function SocialLinks() {
  return (
    <ul className="flex gap-6 md:gap-8">
      {profiles.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="-m-2 block p-2 text-white transition-[color] hover:text-mint"
          >
            <Icon className="h-5 w-auto md:h-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
