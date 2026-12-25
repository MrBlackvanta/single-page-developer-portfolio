import { describe, expect, it } from "vite-plus/test";
import { toSrcSet } from "./to-src-set";

describe("toSrcSet", () => {
  it.each([
    ["one image", [{ src: "/a.webp", width: 540 }], "/a.webp 540w"],
    [
      "several images, in order",
      [
        { src: "/a.webp", width: 540 },
        { src: "/b.webp", width: 1080 },
      ],
      "/a.webp 540w, /b.webp 1080w",
    ],
    ["no images", [], ""],
  ])("describes %s", (_, images, expected) => {
    expect(toSrcSet(images)).toBe(expected);
  });
});
