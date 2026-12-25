import { describe, expect, it, vi } from "vite-plus/test";
import { onRequest } from "../../functions/api/contact";

const SITE = "https://portfolio.example";
const enquiry = JSON.stringify({
  name: "Jane",
  email: "jane@example.com",
  message: "Hello",
});

function post(body = enquiry, origin: string | null = SITE) {
  return new Request(`${SITE}/api/contact`, {
    method: "POST",
    headers: origin ? { Origin: origin } : {},
    body,
  });
}

function stubMailer(response = Response.json({ ok: true })) {
  return {
    fetch: vi.fn<(request: Request) => Promise<Response>>(() =>
      Promise.resolve(response),
    ),
  };
}

describe("POST /api/contact", () => {
  it("hands the enquiry to the mailer and returns its answer", async () => {
    const MAILER = stubMailer(Response.json({ ok: true }, { status: 200 }));

    const response = await onRequest({ request: post(), env: { MAILER } });

    const [forwarded] = MAILER.fetch.mock.lastCall!;
    expect(forwarded.method).toBe("POST");
    expect(new URL(forwarded.url).pathname).toBe("/api/contact");
    expect(await forwarded.text()).toBe(enquiry);
    expect(response.status).toBe(200);
  });

  it("does not pass on this site's origin, which the mailer would reject", async () => {
    const MAILER = stubMailer();

    await onRequest({ request: post(), env: { MAILER } });

    const [forwarded] = MAILER.fetch.mock.lastCall!;
    expect(forwarded.headers.get("Origin")).toBeNull();
  });

  it("tells the mailer which visitor is writing, so it can limit them", async () => {
    const MAILER = stubMailer();
    const request = post();
    request.headers.set("CF-Connecting-IP", "203.0.113.7");

    await onRequest({ request, env: { MAILER } });

    const [forwarded] = MAILER.fetch.mock.lastCall!;
    expect(forwarded.headers.get("CF-Connecting-IP")).toBe("203.0.113.7");
  });

  it("reports a failed delivery instead of hiding it", async () => {
    const MAILER = stubMailer(new Response(null, { status: 502 }));

    const response = await onRequest({ request: post(), env: { MAILER } });

    expect(response.status).toBe(502);
  });

  it.each([
    ["another site", "https://elsewhere.example"],
    ["a script that names no origin", null],
  ])("refuses an enquiry from %s", async (_, origin) => {
    const MAILER = stubMailer();

    const response = await onRequest({
      request: post(enquiry, origin),
      env: { MAILER },
    });

    expect(response.status).toBe(403);
    expect(MAILER.fetch).not.toHaveBeenCalled();
  });

  it("refuses a body no visitor could have typed into the form", async () => {
    const MAILER = stubMailer();

    const response = await onRequest({
      request: post("x".repeat(8001)),
      env: { MAILER },
    });

    expect(response.status).toBe(413);
    expect(MAILER.fetch).not.toHaveBeenCalled();
  });

  it("allows only POST", async () => {
    const response = await onRequest({
      request: new Request(`${SITE}/api/contact`),
      env: { MAILER: stubMailer() },
    });

    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("POST");
  });

  it("fails loudly while the project has no mailer bound", async () => {
    const response = await onRequest({ request: post(), env: {} });

    expect(response.status).toBe(503);
  });
});
