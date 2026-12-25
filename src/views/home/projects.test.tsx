import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Projects from "./projects";

function renderCard(title: string) {
  render(<Projects />);
  const heading = screen.getByRole("heading", { level: 3, name: title });
  return within(heading.closest("article")!);
}

describe("Projects", () => {
  it("is a region named by its heading, with a way to the contact form", () => {
    render(<Projects />);

    const region = within(screen.getByRole("region", { name: "Projects" }));

    expect(
      region.getByRole("heading", { level: 2, name: "Projects" }),
    ).toBeInTheDocument();
    expect(region.getByRole("link", { name: "Contact me" })).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(region.getAllByRole("article")).toHaveLength(6);
  });

  it("gives every project link a name of its own", () => {
    render(<Projects />);

    const names = screen
      .getAllByRole("link", { name: /^View / })
      .map((link) => link.textContent);

    expect(names).toHaveLength(12);
    expect(new Set(names).size).toBe(12);
  });

  it.each([
    [
      "View project: Kanban board",
      "https://kanban-task-management-web-app.abdelrhman-ahmed8881.workers.dev",
    ],
    [
      "View code: Kanban board",
      "https://github.com/MrBlackvanta/kanban-task-management-web-app",
    ],
  ])("opens %s safely in a new tab", (name, href) => {
    const link = renderCard("Kanban board").getByRole("link", { name });

    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("describes the thumbnail and lists the stack", () => {
    const card = renderCard("Invoice manager");

    expect(card.getByRole("img")).toHaveAccessibleName(/invoice list/);
    expect(card.getAllByRole("listitem").map((tag) => tag.textContent)).toEqual(
      ["Next.js", ".NET", "PostgreSQL"],
    );
  });
});
