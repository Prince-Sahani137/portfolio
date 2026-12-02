"use client";

import { openTerminal } from "@/lib/fx-bus";

/** The green `>_` next to your name. Click it to open the terminal. */
export function TerminalPrompt() {
  return (
    <button
      type="button"
      onClick={openTerminal}
      data-sfx="open"
      data-sfx-hover="tick"
      aria-label="Open the terminal"
      title="Open the terminal"
      className="cursor-pointer font-space text-4xl font-bold leading-none text-brand transition-colors hover:text-foreground sm:text-5xl"
    >
      &gt;<span className="caret">_</span>
    </button>
  );
}
