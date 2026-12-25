import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import ContactForm from "./contact-form";

const field = (name: string) => screen.getByRole("textbox", { name });
const submitButton = () => screen.getByRole("button");
const sentNote = () => screen.getByText(/on its way/);
const failedNote = () => screen.getByText(/didn’t send/);

function stubFetch(answer: () => Promise<Response>) {
  const fetchStub = vi.fn<typeof fetch>(answer);
  vi.stubGlobal("fetch", fetchStub);
  return fetchStub;
}

const accept = () => Promise.resolve(Response.json({ ok: true }));

async function fillIn(user = userEvent.setup()) {
  await user.type(field("Name"), "Jane Appleseed");
  await user.type(field("Email"), "jane@example.com");
  await user.type(field("Message"), "Hello there");
  return user;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("ContactForm", () => {
  it("shows no errors before the first submit", async () => {
    render(<ContactForm />);

    await userEvent.type(field("Email"), "jane");
    await userEvent.tab();

    expect(field("Email")).toHaveAttribute("aria-invalid", "false");
  });

  it("flags every empty field and moves to the first one", async () => {
    const fetchStub = stubFetch(accept);
    render(<ContactForm />);

    await userEvent.click(submitButton());

    expect(field("Name")).toHaveFocus();
    expect(field("Name")).toHaveAccessibleDescription("Please enter your name");
    expect(field("Email")).toHaveAccessibleDescription(
      "Please enter your email",
    );
    expect(field("Message")).toHaveAccessibleDescription(
      "Please enter a message",
    );
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it("speaks up again when Enter is pressed in the field at fault", async () => {
    render(<ContactForm />);
    await userEvent.click(field("Name"));

    await userEvent.keyboard("{Enter}");
    const firstNote = screen.getByText("Please check the highlighted fields.");
    expect(screen.getByRole("status")).toContainElement(firstNote);

    await userEvent.keyboard("{Enter}");
    expect(screen.getByText("Please check the highlighted fields.")).not.toBe(
      firstNote,
    );
  });

  it("flags a badly formatted email and clears it once it is fixed", async () => {
    stubFetch(accept);
    render(<ContactForm />);
    const user = await fillIn();
    await user.clear(field("Email"));
    await user.type(field("Email"), "jane#example.com");

    await user.click(submitButton());

    expect(field("Email")).toHaveFocus();
    expect(field("Email")).toBeInvalid();
    expect(field("Email")).toHaveAccessibleDescription(
      "Sorry, invalid format here",
    );
    expect(field("Name")).toHaveAttribute("aria-invalid", "false");

    await user.clear(field("Email"));
    await user.type(field("Email"), "jane@example.com");

    expect(field("Email")).toBeValid();
    expect(field("Email")).not.toHaveAccessibleDescription();
  });

  it("sends the enquiry, confirms it and empties the fields", async () => {
    const fetchStub = stubFetch(accept);
    render(<ContactForm />);
    const user = await fillIn();

    await user.click(submitButton());

    const [url, init] = fetchStub.mock.lastCall!;
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init!.body as string)).toEqual({
      name: "Jane Appleseed",
      email: "jane@example.com",
      message: "Hello there",
      company: "",
    });
    expect(sentNote()).toHaveAttribute("data-show");
    expect(field("Name")).toHaveValue("");
    expect(field("Message")).toHaveValue("");
    expect(field("Name")).toHaveAttribute("aria-invalid", "false");
  });

  it("does not flag the fields it has just emptied", async () => {
    stubFetch(accept);
    render(<ContactForm />);
    await userEvent.click(submitButton());
    const user = await fillIn();

    await user.click(submitButton());

    expect(sentNote()).toHaveAttribute("data-show");
    for (const name of ["Name", "Email", "Message"])
      expect(field(name)).toHaveAttribute("aria-invalid", "false");
  });

  it("reports what a bot typed into the hidden field", async () => {
    const fetchStub = stubFetch(accept);
    render(<ContactForm />);
    const user = await fillIn();
    await user.type(screen.getByLabelText("Leave this field empty"), "spam");

    await user.click(submitButton());

    const [, init] = fetchStub.mock.lastCall!;
    expect(JSON.parse(init!.body as string)).toMatchObject({ company: "spam" });
  });

  it.each([
    [
      "the server refuses it",
      () => Promise.resolve(new Response(null, { status: 502 })),
    ],
    ["the network drops", () => Promise.reject(new TypeError("offline"))],
  ])("keeps what was typed when %s", async (_, answer) => {
    stubFetch(answer);
    render(<ContactForm />);
    const user = await fillIn();

    await user.click(submitButton());

    expect(failedNote()).toHaveAttribute("data-show");
    expect(sentNote()).not.toHaveAttribute("data-show");
    expect(field("Message")).toHaveValue("Hello there");
    expect(submitButton()).toHaveAccessibleName("Send message");
  });

  it("sends once, however often the button is pressed", async () => {
    let answer: (response: Response) => void = () => {};
    const fetchStub = stubFetch(
      () => new Promise((resolve) => (answer = resolve)),
    );
    render(<ContactForm />);
    const user = await fillIn();

    await user.dblClick(submitButton());

    expect(fetchStub).toHaveBeenCalledOnce();
    expect(submitButton()).toHaveAccessibleName("Sending…");
    expect(submitButton()).toHaveFocus();
    expect(field("Message")).toHaveAttribute("readonly");

    await act(async () => answer(Response.json({ ok: true })));
    expect(submitButton()).toHaveAccessibleName("Send message");
  });

  it("announces a second confirmation with a fresh node", async () => {
    stubFetch(accept);
    render(<ContactForm />);
    const user = await fillIn();
    await user.click(submitButton());
    const firstNote = sentNote();

    await fillIn(user);
    await user.click(submitButton());

    expect(sentNote()).not.toBe(firstNote);
    expect(screen.getByRole("status")).toContainElement(sentNote());
  });

  it("puts the confirmation away on its own", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    stubFetch(accept);
    render(<ContactForm />);
    const user = await fillIn(
      userEvent.setup({ advanceTimers: vi.advanceTimersByTime }),
    );
    await user.click(submitButton());
    expect(sentNote()).toHaveAttribute("data-show");

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(sentNote()).not.toHaveAttribute("data-show");
  });
});
