import portrait348 from "@/assets/portrait-348.webp";
import portrait445 from "@/assets/portrait-445.webp";
import portrait700 from "@/assets/portrait-700.webp";
import portrait842 from "@/assets/portrait-842.webp";
import { Rings } from "@/components/effects";
import { SITE_NAME } from "@/data";
import { toSrcSet } from "@/lib";

const portraits = [portrait348, portrait445, portrait700, portrait842];

export default function Hero() {
  return (
    <section className="relative overflow-x-clip pb-20 md:pb-15 lg:pb-26">
      <Rings className="pointer-events-none absolute top-31 -left-86 text-white md:top-22 md:-left-66 lg:top-33 lg:-left-25" />
      <div className="relative v-container grid justify-items-center md:justify-items-start">
        <div className="flex h-96 w-44 justify-center overflow-clip bg-linear-to-b/srgb from-charcoal/0 to-charcoal pt-35 md:col-start-1 md:row-start-1 md:-mr-8 md:h-150 md:w-80 md:justify-self-end md:bg-charcoal md:bg-none md:pt-32 lg:mr-0 lg:h-180 lg:w-111 lg:pt-35">
          <img
            src={portrait445.src}
            srcSet={toSrcSet(portraits)}
            sizes="(min-width: 64rem) 444px, (min-width: 48rem) 352px, 176px"
            width={portrait445.width}
            height={portrait445.height}
            alt={`Portrait of ${SITE_NAME}`}
            fetchPriority="high"
            className="h-fit w-44 max-w-none md:w-88 lg:w-111"
          />
        </div>
        <div className="pointer-events-none absolute top-64 -right-16 size-32 v-drift rounded-full border border-white [--drift:-16px] md:top-118 lg:top-130 lg:right-103" />
        <div className="mt-10 text-center md:relative md:col-start-1 md:row-start-1 md:mt-0 md:pt-38 md:text-left lg:pt-50">
          <h1 className="text-display-sm text-white md:text-display-md xl:text-display forced-colors:leading-[1.3]">
            Nice to <br className="hidden md:max-lg:inline" />
            meet you! <br className="md:max-lg:hidden" />
            I’m <br className="hidden md:max-lg:inline" />
            <span className="relative inline-block after:absolute after:inset-x-0 after:top-full after:h-1 after:origin-left after:bg-mint motion-safe:after:animate-draw md:mt-2.5 md:after:h-1.5 lg:mt-0">
              Abdelrhman
            </span>
            .
          </h1>
          <p className="mt-6 max-w-111 md:mt-16 md:text-body lg:mt-10">
            Based in Egypt, I’m a front-end developer passionate about building
            accessible web apps that users love.
          </p>
          <a href="#contact" className="v-link mt-6 md:mt-9 lg:mt-17">
            Contact me
          </a>
        </div>
      </div>
    </section>
  );
}
