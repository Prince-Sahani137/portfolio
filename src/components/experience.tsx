"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./icons";
import type { Experience } from "@/lib/site";

function Row({ item, defaultOpen }: { item: Experience; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const status = item.end ? `${item.start} – ${item.end}` : item.start;
  const ongoing = !item.end;

  return (
    <li className="box-soft bg-background/40 p-3">
      <div className="flex items-start gap-3">
        <span
          className={`relative flex size-14 shrink-0 items-center justify-center overflow-hidden border border-line bg-gradient-to-br ${item.logoTone} text-sm font-bold text-white`}
        >
          {item.logoImage ? (
            <Image src={item.logoImage} alt="" fill sizes="56px" className="object-cover" />
          ) : (
            item.logo
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{item.org}</p>
              <p className="truncate text-xs text-muted-foreground">{item.role}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1.5 border border-line px-2 py-0.5 text-[11px] sm:inline-flex">
                {ongoing ? <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" /> : null}
                {status}
              </span>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={`${open ? "Hide" : "Show"} details for ${item.org}`}
                data-sfx="expand"
                className="flex size-7 cursor-pointer items-center justify-center border border-line text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Icon name={open ? "chevron-up" : "chevron-down"} className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {open ? (
        <ul className="mt-3 flex flex-col gap-1.5 pl-1 text-xs leading-relaxed text-muted-foreground">
          {item.highlights.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true" className="text-brand">
                •
              </span>
              {line}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <Row key={item.org} item={item} defaultOpen={i === 0} />
      ))}
    </ul>
  );
}
