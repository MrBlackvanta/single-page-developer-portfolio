import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Hero from "./hero";

describe("Hero", () => {
  it("reads the broken-up heading as one sentence", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Nice to meet you! I’m Abdelrhman.",
      }),
    ).toBeInTheDocument();
  });

  it("describes the portrait and hides the decorations", () => {
    render(<Hero />);

    expect(screen.getAllByRole("img")).toEqual([
      screen.getByRole("img", { name: "Portrait of Abdelrhman Abdelaal" }),
    ]);
  });

  it("sends the call to action to the contact form", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: "Contact me" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });
});
