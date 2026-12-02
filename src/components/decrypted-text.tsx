"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { whenBootDone } from "@/lib/boot";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/**
 * Text that scrambles and resolves left to right (in the spirit of React Bits' DecryptedText).
 * The real text is always in the DOM for crawlers and screen readers.
 *  - animateOn="mount": plays once when the page loads
 *  - animateOn="hover": plays every time the pointer enters (use on nav links)
 *  - animateOn="view": plays once when scrolled into view
 */
export function DecryptedText({
  text,
  animateOn = "view",
  duration = 700,
  className = "",
  immediate = false,
}: {
  text: string;
  animateOn?: "mount" | "hover" | "view";
  duration?: number;
  className?: string;
  /** start right away instead of waiting for the intro screen to finish */
  immediate?: boolean;
}) {
  const [shown, setShown] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const played = useRef(false);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const settled = Math.floor(progress * text.length);
      setShown(
        text
          .split("")
          .map((ch, i) =>
            i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (progress < 1) raf.current = requestAnimationFrame(tick);
      else setShown(text);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => {
    if (animateOn === "mount") {
      const off = immediate ? (run(), () => {}) : whenBootDone(run);
      return () => {
        off();
        cancelAnimationFrame(raf.current);
      };
    } else if (animateOn === "view" && ref.current) {
      const el = ref.current;
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !played.current) {
          played.current = true;
          run();
          io.disconnect();
        }
      });
      io.observe(el);
      return () => io.disconnect();
    }
    return () => cancelAnimationFrame(raf.current);
  }, [animateOn, run, immediate]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={text}
      data-decrypt=""
      onMouseEnter={run}
      onFocus={animateOn === "hover" ? run : undefined}
    >
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
