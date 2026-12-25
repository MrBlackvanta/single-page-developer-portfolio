import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteHeader from "./site-header";

describe("SiteHeader", () => {
  it("is the banner landmark and leads home", () => {
    render(<SiteHeader />);

    const logo = within(screen.getByRole("banner")).getByRole("link", {
      name: "abdelaal",
    });

    expect(logo).toHaveAttribute("href", "/");
  });

  it.each([
    ["GitHub", "https://github.com/MrBlackvanta"],
    ["LinkedIn", "https://www.linkedin.com/in/abdelrhman-vanta/"],
    ["Upwork", "https://www.upwork.com/freelancers/mrblackvanta"],
  ])("names the %s icon and opens it safely in a new tab", (name, href) => {
    render(<SiteHeader />);

    const link = screen.getByRole("link", { name });

    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
