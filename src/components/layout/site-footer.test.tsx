import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteFooter from "./site-footer";

describe("SiteFooter", () => {
  it("is the contentinfo landmark and ends with the signature", () => {
    render(<SiteFooter />);

    const footer = screen.getByRole("contentinfo");

    expect(footer.lastElementChild).toHaveTextContent(
      "Coded by Abdelrhman Abdelaal.",
    );
  });

  it("opens the profile in a new tab without handing it the opener", () => {
    render(<SiteFooter />);

    const link = within(screen.getByRole("contentinfo")).getByRole("link", {
      name: "Abdelrhman Abdelaal",
    });

    expect(link).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/abdelrhman-vanta/",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("repeats the way home and the profiles", () => {
    render(<SiteFooter />);

    const footer = within(screen.getByRole("contentinfo"));

    expect(footer.getByRole("link", { name: "abdelaal" })).toHaveAttribute(
      "href",
      "/",
    );
    for (const name of ["GitHub", "LinkedIn", "Upwork"])
      expect(footer.getByRole("link", { name })).toBeVisible();
  });
});
