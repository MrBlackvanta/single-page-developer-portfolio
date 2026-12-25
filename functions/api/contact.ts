type Context = {
  request: Request;
  env: { MAILER?: { fetch: (request: Request) => Promise<Response> } };
};

const MAILER_URL = "https://abdelaal.dev/api/contact";
const MAX_BODY_LENGTH = 8000;

function failure(status: number, error: string, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

export async function onRequest({ request, env }: Context) {
  if (request.method !== "POST")
    return failure(405, "Only POST is supported", { Allow: "POST" });

  if (request.headers.get("Origin") !== new URL(request.url).origin)
    return failure(403, "The enquiry came from another origin");

  if (!env.MAILER) return failure(503, "The MAILER service binding is missing");

  const body = await request.text();
  if (body.length > MAX_BODY_LENGTH)
    return failure(413, "The enquiry is too long");

  return env.MAILER.fetch(
    new Request(MAILER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "CF-Connecting-IP": request.headers.get("CF-Connecting-IP") ?? "",
      },
      body,
    }),
  );
}
