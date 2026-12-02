import type { ReactNode } from "react";
import { DecryptedText } from "./decrypted-text";

/** `[ Title ]■` heading used by every section */
export function BracketHeading({
  title,
  subtitle,
  as: Tag = "h2",
  cursor = false,
  right,
  className = "",
}: {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  cursor?: boolean;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      <div className="flex min-w-0 flex-col gap-1">
        <Tag className="font-space text-xl font-bold tracking-tight sm:text-2xl">
          <span className="text-muted-foreground">[ </span>
          <DecryptedText text={title} animateOn="view" />
          <span className="text-muted-foreground"> ]</span>
          {cursor ? <span className="cursor-block" aria-hidden="true" /> : null}
        </Tag>
        {subtitle ? <p className="text-xs text-muted-foreground">{subtitle}</p> : null}
      </div>
      {right ? <div className="shrink-0 pt-1 text-xs">{right}</div> : null}
    </div>
  );
}

export function Hatch({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`hatch hatch-band ${className}`} />;
}
