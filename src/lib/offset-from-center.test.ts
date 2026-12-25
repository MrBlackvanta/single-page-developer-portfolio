import { describe, expect, it } from "vite-plus/test";
import { offsetFromCenter } from "./offset-from-center";

describe("offsetFromCenter", () => {
  it.each([
    ["the start edge", 0, 1000, -1],
    ["a quarter in", 250, 1000, -0.5],
    ["the centre", 500, 1000, 0],
    ["three quarters in", 750, 1000, 0.5],
    ["the end edge", 1000, 1000, 1],
    ["a drag past the start", -400, 1000, -1],
    ["a drag past the end", 1400, 1000, 1],
    ["a collapsed viewport", 0, 0, 0],
  ])("maps %s", (_, position, length, expected) => {
    expect(offsetFromCenter(position, length)).toBe(expected);
  });
});
