import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Tiny inline markup for config text:
 *   **bold**   __underlined__   [label](https://… or /internal)   and nesting like [**TailDeck**](/projects/taildeck)
 */
const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|__[^_]+__)/g;

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const inner = <RichText text={label} />;
          const cls =
            "text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand hover:decoration-brand";
          return href.startsWith("/") ? (
            <Link key={i} href={href} data-sfx="tap" className={cls}>
              {inner}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" data-sfx="tap" className={cls}>
              {inner}
            </a>
          );
        }
        if (part.startsWith("**")) {
          return (
            <strong key={i} className="font-bold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("__")) {
          return (
            <span key={i} className="underline decoration-muted-foreground/70 decoration-dotted underline-offset-4">
              {part.slice(2, -2)}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
