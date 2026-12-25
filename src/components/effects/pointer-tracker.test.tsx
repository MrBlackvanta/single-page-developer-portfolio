import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import PointerTracker from "./pointer-tracker";

const root = document.documentElement;

function movePointer(pointerType: string) {
  fireEvent.pointerMove(root, {
    pointerType,
    clientX: window.innerWidth,
    clientY: window.innerHeight / 4,
  });
}

function pointerOffset() {
  return [
    root.style.getPropertyValue("--pointer-x"),
    root.style.getPropertyValue("--pointer-y"),
  ];
}

describe("PointerTracker", () => {
  it("publishes how far the mouse is from the centre of the viewport", () => {
    render(<PointerTracker />);

    movePointer("mouse");

    expect(pointerOffset()).toEqual(["1.000", "-0.500"]);
  });

  it("ignores a finger, so nothing jumps when the page is tapped", () => {
    render(<PointerTracker />);

    movePointer("touch");

    expect(pointerOffset()).toEqual(["", ""]);
  });

  it("returns to rest when the mouse leaves the page", () => {
    render(<PointerTracker />);
    movePointer("mouse");

    fireEvent.pointerLeave(root);

    expect(pointerOffset()).toEqual(["", ""]);
  });

  it("stops listening and cleans up once unmounted", () => {
    const { unmount } = render(<PointerTracker />);
    movePointer("mouse");

    unmount();
    expect(pointerOffset()).toEqual(["", ""]);

    movePointer("mouse");
    expect(pointerOffset()).toEqual(["", ""]);
  });
});
