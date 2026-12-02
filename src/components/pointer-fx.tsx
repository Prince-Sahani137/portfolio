"use client";

import { useEffect } from "react";

/** Mouse-only polish: `.tilt` elements lean toward the pointer (--rx / --ry). */
export function PointerFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const el = (event.target as Element | null)?.closest?.<HTMLElement>(".tilt");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      el.style.setProperty("--ry", `${((px / rect.width - 0.5) * 6).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-(py / rect.height - 0.5) * 6).toFixed(2)}deg`);
    };

    const onOut = (event: PointerEvent) => {
      const el = (event.target as Element | null)?.closest?.<HTMLElement>(".tilt");
      if (!el) return;
      if (event.relatedTarget instanceof Node && el.contains(event.relatedTarget)) return;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}
