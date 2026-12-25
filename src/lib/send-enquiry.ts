import type { Enquiry } from "./enquiry";

const TIMEOUT = 15_000;

export async function sendEnquiry(
  enquiry: Enquiry,
  trap: FormDataEntryValue | null,
) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, company: trap }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return response.ok;
  } catch {
    return false;
  }
}
