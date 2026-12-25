import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { EMPTY_ENQUIRY } from "./enquiry";
import { sendEnquiry } from "./send-enquiry";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("sendEnquiry", () => {
  it("gives up on a server that never answers", async () => {
    const deadline = new AbortController();
    vi.spyOn(AbortSignal, "timeout").mockReturnValue(deadline.signal);
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(
        (_, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener("abort", () =>
              reject(new DOMException("Timed out", "TimeoutError")),
            );
          }),
      ),
    );

    const sent = sendEnquiry(EMPTY_ENQUIRY, "");
    deadline.abort();

    await expect(sent).resolves.toBe(false);
  });
});
