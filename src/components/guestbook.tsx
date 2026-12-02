"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { playFx } from "@/lib/fx-bus";
import type { GuestbookEntry } from "@/lib/guestbook";

const MAX_MESSAGE = 280;

function hash(name: string) {
  let h = 2166136261;
  for (let i = 0; i < name.length; i += 1) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A 5x5 mirrored pixel avatar generated from the name, so nobody needs a profile picture. */
function Identicon({ name, className = "size-10" }: { name: string; className?: string }) {
  const h = hash(name.toLowerCase() || "?");
  const cells: boolean[] = [];
  for (let y = 0; y < 5; y += 1) {
    for (let x = 0; x < 5; x += 1) {
      const col = x < 3 ? x : 4 - x;
      cells.push(((h >> (y * 3 + col)) & 1) === 1);
    }
  }
  const hue = h % 360;
  return (
    <svg
      viewBox="0 0 5 5"
      aria-hidden="true"
      className={`${className} shrink-0 border border-line-strong bg-muted`}
      shapeRendering="crispEdges"
    >
      {cells.map((on, i) =>
        on ? (
          <rect key={i} x={i % 5} y={Math.floor(i / 5)} width="1" height="1" fill={`hsl(${hue} 70% 55%)`} />
        ) : null,
      )}
    </svg>
  );
}

function ago(value: string) {
  const diff = Math.max(0, Date.now() - new Date(value).getTime());
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} day${d === 1 ? "" : "s"} ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo} month${mo === 1 ? "" : "s"} ago`;
  return new Date(value).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

const field =
  "w-full border border-line-strong bg-transparent px-3 py-2 text-xs outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand";

export function Guestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot: humans never see or fill this
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/guestbook", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("bad response");
        return response.json() as Promise<{ entries: GuestbookEntry[] }>;
      })
      .then((data) => setEntries(data.entries ?? []))
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const canSign = name.trim().length > 0 && message.trim().length > 0;

  async function handleSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    if (!canSign || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, website, company }),
      });
      const data = (await response.json()) as { entry?: GuestbookEntry; error?: string };
      if (!response.ok || !data.entry) {
        throw new Error(data.error ?? "Could not sign the guestbook.");
      }
      setEntries((current) => [data.entry as GuestbookEntry, ...current]);
      setName("");
      setWebsite("");
      setMessage("");
      setSigned(true);
      playFx("confetti", window.innerWidth / 2, window.innerHeight * 0.72);
      window.setTimeout(() => setSigned(false), 5000);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not sign the guestbook.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form onSubmit={handleSubmit} className="box relative flex flex-col gap-4 self-start p-5">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
          name="company"
        />

        <label className="flex flex-col gap-1.5 text-xs">
          <span>
            Name <span className="text-brand">*</span>
          </span>
          <input
            type="text"
            required
            maxLength={40}
            placeholder="Your name..."
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={field}
            name="name"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span>
            Website <span className="text-muted-foreground">(optional)</span>
          </span>
          <input
            type="url"
            maxLength={200}
            placeholder="https://..."
            autoComplete="url"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className={field}
            name="website"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="flex items-center justify-between">
            <span>
              Message <span className="text-brand">*</span>
            </span>
            <span className="tabular-nums text-muted-foreground">{MAX_MESSAGE - message.length}</span>
          </span>
          <textarea
            name="message"
            maxLength={MAX_MESSAGE}
            required
            rows={4}
            placeholder="Write something nice..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                void handleSubmit();
              }
            }}
            className={`${field} resize-none leading-relaxed`}
          />
        </label>

        <button
          type="submit"
          data-sfx="tap"
          data-sfx-hover="tick"
          disabled={!canSign || submitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 border border-line-strong px-4 py-2.5 text-xs transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
        >
          [ {submitting ? "Submitting…" : "Submit Message"} <Icon name="arrow-right" className="size-3.5" /> ]
        </button>

        {signed ? (
          <p className="inline-flex items-center gap-1.5 text-xs text-brand" role="status">
            <Icon name="check" className="size-3.5" /> Signed. Thanks for stopping by!
          </p>
        ) : null}
        {error ? (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      <section className="box p-5">
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3">
          <h2 className="text-sm font-bold">Messages</h2>
          <span className="text-xs tabular-nums text-muted-foreground">( {entries.length} )</span>
        </div>

        {loading ? (
          <p className="py-4 text-xs text-muted-foreground">Loading messages…</p>
        ) : entries.length === 0 ? (
          <p className="py-4 text-xs text-muted-foreground">No messages yet. Be the first to sign it.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {entries.map((entry) => (
              <li key={entry.id}>
                <article className="box-soft flex gap-3 p-3">
                  <Identicon name={entry.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="flex min-w-0 items-center gap-1.5 text-xs font-bold">
                        {entry.website ? (
                          <a
                            href={entry.website}
                            target="_blank"
                            rel="nofollow ugc noopener noreferrer"
                            className="truncate underline decoration-line-strong underline-offset-4 hover:text-brand"
                          >
                            {entry.name}
                          </a>
                        ) : (
                          <span className="truncate">{entry.name}</span>
                        )}
                        {entry.website ? <Icon name="arrow-up-right" className="size-3 shrink-0 text-brand" /> : null}
                      </h3>
                      <time dateTime={entry.createdAt} className="text-[11px] text-muted-foreground">
                        [ {ago(entry.createdAt)} ]
                      </time>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap break-words text-xs leading-relaxed text-muted-foreground">
                      {entry.message}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
