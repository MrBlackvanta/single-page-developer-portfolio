import { PointerTracker, Rings } from "@/components/effects";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There’s nothing at this address. Head back to the home page to see my work and get in touch.";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="relative flex grow flex-col overflow-x-clip pb-20 md:pb-15 lg:pb-26">
      <PointerTracker />
      <Rings className="pointer-events-none absolute top-31 -left-86 text-white md:top-22 md:-left-66 lg:top-33 lg:-left-25" />
      <div className="relative v-container flex grow flex-col items-center gap-10 md:flex-row-reverse md:items-stretch md:justify-between">
        <p className="flex h-72 w-44 items-end justify-center bg-linear-to-b/srgb from-charcoal/0 to-charcoal pb-10 text-display-md text-white md:h-auto md:min-h-120 md:w-80 md:items-center md:bg-charcoal md:bg-none md:pb-0 lg:w-111 lg:text-display">
          404
        </p>
        <div className="pointer-events-none absolute top-44 -right-16 size-32 v-drift rounded-full border border-white [--drift:-16px] md:top-auto md:bottom-10 lg:right-103 lg:bottom-17" />
        <div className="text-center md:self-center md:pt-16 md:text-left lg:pt-50">
          <h1 className="text-display-sm text-white md:text-display-md xl:text-display forced-colors:leading-[1.3]">
            Page not <br />
            found.
          </h1>
          <p className="mt-6 max-w-111 text-pretty md:mt-10 md:text-body">
            {description}
          </p>
          <Link href="/" className="v-link mt-6 md:mt-9 lg:mt-17">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
