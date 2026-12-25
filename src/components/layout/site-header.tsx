import Logo from "./logo";
import SocialLinks from "./social-links";

export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="v-container flex flex-col items-center gap-5 pt-5 md:flex-row md:justify-between md:pt-7 lg:pt-10 lg:pr-16">
        <Logo />
        <SocialLinks />
      </div>
    </header>
  );
}
