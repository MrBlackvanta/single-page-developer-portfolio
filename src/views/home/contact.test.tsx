import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Contact from "./contact";
import Hero from "./hero";
import Projects from "./projects";

describe("Contact", () => {
  it("is where both contact links lead", () => {
    render(
      <>
        <Hero />
        <Projects />
        <Contact />
      </>,
    );

    const { id } = screen.getByRole("region", { name: "Contact" });
    const links = screen.getAllByRole("link", { name: "Contact me" });

    expect(links).toHaveLength(2);
    for (const link of links) expect(link).toHaveAttribute("href", `#${id}`);
  });
});
