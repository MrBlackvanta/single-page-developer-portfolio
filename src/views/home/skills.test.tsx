import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Skills from "./skills";

describe("Skills", () => {
  it("is a region named by a heading the design does not draw", () => {
    render(<Skills />);

    const region = screen.getByRole("region", { name: "Skills" });

    expect(
      within(region).getByRole("heading", { level: 2, name: "Skills" }),
    ).toBeInTheDocument();
  });

  it("follows every skill with its own years of experience", () => {
    render(<Skills />);

    const skills = screen.getAllByRole("term");

    expect(skills).toHaveLength(6);
    for (const skill of skills) {
      expect(skill.nextElementSibling).toBe(
        within(skill.parentElement!).getByRole("definition"),
      );
      expect(skill.nextElementSibling).toHaveTextContent(
        /^[1-9]\d* Years Experience$/,
      );
    }
  });
});
