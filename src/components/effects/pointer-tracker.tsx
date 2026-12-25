"use client";

import { offsetFromCenter } from "@/lib/offset-from-center";
import { useEffect } from "react";

export default function PointerTracker() {
  useEffect(() => {
    const root = document.documentElement;

    function follow({ pointerType, clientX, clientY }: PointerEvent) {
      if (pointerType !== "mouse") return;

      const x = offsetFromCenter(clientX, window.innerWidth);
      const y = offsetFromCenter(clientY, window.innerHeight);
      root.style.setProperty("--pointer-x", x.toFixed(3));
      root.style.setProperty("--pointer-y", y.toFixed(3));
    }

    function release() {
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    }

    root.addEventListener("pointermove", follow, { passive: true });
    root.addEventListener("pointerleave", release);

    return () => {
      release();
      root.removeEventListener("pointermove", follow);
      root.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
