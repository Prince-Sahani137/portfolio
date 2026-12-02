"use client";

import { useEffect, useState } from "react";

/** A little looping terminal: types each line, keeps the last few, then starts over. */
export function TypedTerminal({ lines }: { lines: string[] }) {
  const [done, setDone] = useState<string[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(lines.slice(0, 3));
      return;
    }
    let cancelled = false;
    let timer = 0;
    let line = 0;
    let char = 0;
    let history: string[] = [];

    const step = () => {
      if (cancelled) return;
      const text = lines[line % lines.length];
      if (char <= text.length) {
        setTyping(text.slice(0, char));
        char += 1;
        timer = window.setTimeout(step, text.startsWith("$") ? 55 : 28);
      } else {
        history = [...history, text].slice(-4);
        setDone(history);
        setTyping("");
        line += 1;
        char = 0;
        if (line % lines.length === 0) history = [];
        timer = window.setTimeout(step, 900);
      }
    };
    timer = window.setTimeout(step, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines]);

  return (
    <div
      aria-hidden="true"
      data-no-scramble
      className="box-soft flex h-28 flex-col justify-end gap-0.5 overflow-hidden bg-background/50 p-3 text-xs"
    >
      {done.map((l, i) => (
        <span key={`${l}-${i}`} className={l.startsWith("$") ? "text-brand" : "text-muted-foreground"}>
          {l}
        </span>
      ))}
      <span className={typing.startsWith("$") ? "text-brand" : "text-muted-foreground"}>
        {typing}
        <span className="cursor-block !h-3" />
      </span>
    </div>
  );
}
