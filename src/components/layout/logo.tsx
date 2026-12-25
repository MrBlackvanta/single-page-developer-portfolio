import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-logo-sm text-white transition-[color] hover:text-mint md:text-logo"
    >
      abdelaal
    </Link>
  );
}
