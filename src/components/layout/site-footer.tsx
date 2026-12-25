import Logo from "./logo";
import Signature from "./signature";
import SocialLinks from "./social-links";

export default function SiteFooter() {
  return (
    <footer className="relative bg-charcoal">
      <div className="v-container">
        <div className="flex flex-col items-center gap-5 border-t border-white pt-10 pb-15 md:flex-row md:justify-between md:pt-7.5 md:pb-10 lg:pt-12 lg:pb-23">
          <Logo />
          <SocialLinks />
        </div>
      </div>
      <Signature />
    </footer>
  );
}
