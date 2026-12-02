"use client";

import { useEffect, useMemo, useState } from "react";
import { CountUp } from "./count-up";
import { site } from "@/lib/site";

type Contribution = { date: string; count: number; level: number };
type ApiResponse = { total: Record<string, number>; contributions: Contribution[] };

const LEVEL_CLASS = [
  "bg-muted border border-line/60",
  "bg-brand/25",
  "bg-brand/45",
  "bg-brand/70",
  "bg-brand",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];

function chunkWeeks(days: Contribution[]) {
  const weeks: (Contribution | null)[][] = [];
  let current: (Contribution | null)[] = [];
  if (days.length > 0) {
    const offset = new Date(`${days[0].date}T00:00:00`).getDay();
    for (let i = 0; i < offset; i += 1) current.push(null);
  }
  for (const day of days) {
    current.push(day);
    if (current.length === 7) {
      weeks.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    while (current.length < 7) current.push(null);
    weeks.push(current);
  }
  return weeks;
}

function computeStats(days: Contribution[]) {
  const total = days.reduce((n, d) => n + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;

  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // current streak: today may still be empty, so start from yesterday in that case
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i -= 1;
  let current = 0;
  while (i >= 0 && days[i].count > 0) {
    current += 1;
    i -= 1;
  }

  let best = days[0];
  const byWeekday = new Array(7).fill(0) as number[];
  for (const d of days) {
    if (d.count > (best?.count ?? 0)) best = d;
    byWeekday[new Date(`${d.date}T00:00:00`).getDay()] += d.count;
  }
  const topDay = byWeekday.indexOf(Math.max(...byWeekday));

  return {
    total,
    active,
    longest,
    current,
    best: best?.count ?? 0,
    bestDate: best?.date,
    perWeek: days.length ? Math.round((total / days.length) * 7 * 10) / 10 : 0,
    busiest: total > 0 ? WEEKDAYS[topDay] : "—",
  };
}

function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="box-soft flex flex-col gap-0.5 p-3">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <span data-no-scramble className="font-space text-xl font-bold leading-tight">
        {value}
      </span>
      {hint ? <span className="truncate text-[10px] text-muted-foreground">{hint}</span> : null}
    </div>
  );
}

export function Heatmap() {
  const [days, setDays] = useState<Contribution[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${site.githubHandle}?y=last`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("bad response");
        return response.json() as Promise<ApiResponse>;
      })
      .then((data) => setDays(data.contributions))
      .catch((error: unknown) => {
        if ((error as Error)?.name === "AbortError") return;
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const weeks = useMemo(() => (days ? chunkWeeks(days) : null), [days]);
  const stats = useMemo(() => (days ? computeStats(days) : null), [days]);
  const columns = weeks?.length ?? 53;

  // a month label above the first week of each month
  const monthLabels = useMemo(() => {
    if (!weeks) return [] as { col: number; label: string }[];
    const out: { col: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, col) => {
      const first = week.find(Boolean);
      if (!first) return;
      const month = new Date(`${first.date}T00:00:00`).getMonth();
      if (month !== lastMonth && (out.length === 0 || col - out[out.length - 1].col >= 3)) {
        out.push({ col, label: MONTHS[month] });
        lastMonth = month;
      }
    });
    return out;
  }, [weeks]);

  const empty = "—";

  return (
    <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-start">
      <div className="flex min-w-0 flex-1 flex-col gap-2 @3xl:max-w-[1000px]">
        <div
          aria-hidden="true"
          className="grid text-[10px] text-muted-foreground"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {monthLabels.map(({ col, label }) => (
            <span key={`${label}-${col}`} style={{ gridColumn: `${col + 1} / span 3` }}>
              {label}
            </span>
          ))}
        </div>

        <div
          className="grid gap-[3px] sm:gap-1"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: "repeat(7, auto)",
            gridAutoFlow: "column",
          }}
        >
          {weeks
            ? weeks.flatMap((week, weekIndex) =>
                week.map((day, dayIndex) =>
                  day ? (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                      className={`aspect-square ${LEVEL_CLASS[day.level] ?? LEVEL_CLASS[0]}`}
                    />
                  ) : (
                    <span key={`e-${weekIndex}-${dayIndex}`} aria-hidden="true" className="aspect-square" />
                  ),
                ),
              )
            : Array.from({ length: 53 * 7 }).map((_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={`aspect-square bg-muted ${failed ? "" : "animate-pulse"}`}
                />
              ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span data-no-scramble>
            {failed
              ? "Live GitHub data is unavailable right now. Check the profile instead."
              : stats
                ? `${stats.total} contributions in the last year`
                : "Loading contributions…"}
          </span>
          <span className="flex items-center gap-1.5">
            Less
            {LEVEL_CLASS.map((className) => (
              <span key={className} className={`size-3 ${className}`} />
            ))}
            More
          </span>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-3 @3xl:grid-cols-3">
        <Stat label="Total" value={stats ? <CountUp to={stats.total} /> : empty} hint="last 12 months" />
        <Stat
          label="Current streak"
          value={stats ? <><CountUp to={stats.current} /> d</> : empty}
          hint="days in a row"
        />
        <Stat
          label="Longest streak"
          value={stats ? <><CountUp to={stats.longest} /> d</> : empty}
          hint="best run this year"
        />
        <Stat
          label="Best day"
          value={stats ? <CountUp to={stats.best} /> : empty}
          hint={stats?.bestDate}
        />
        <Stat
          label="Active days"
          value={stats ? <CountUp to={stats.active} /> : empty}
          hint={stats ? `of ${days?.length ?? 365}` : undefined}
        />
        <Stat label="Busiest day" value={stats ? stats.busiest : empty} hint={stats ? `${stats.perWeek} / week` : undefined} />
      </div>
    </div>
  );
}
