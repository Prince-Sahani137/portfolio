"use client";

import { useEffect, useRef, useState } from "react";
import { LAND_B64, LAND_H, LAND_W } from "@/lib/land-mask";
import { compass, moonHorizon, moonState, type MoonState } from "@/lib/moon";
import { globe as cfg } from "@/lib/site";

// ── land lookup (1-bit equirectangular mask) ────────────────────────────────
const MASK = Uint8Array.from(atob(LAND_B64), (c) => c.charCodeAt(0));
const isLand = (lat: number, lon: number) => {
  const x = Math.min(LAND_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * LAND_W)));
  const y = Math.min(LAND_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * LAND_H)));
  const i = y * LAND_W + x;
  return ((MASK[i >> 3] >> (7 - (i & 7))) & 1) === 1;
};

const DEG = Math.PI / 180;
type Pt = { x: number; y: number; z: number };

const fromLatLon = (lat: number, lon: number): Pt => ({
  x: Math.cos(lat * DEG) * Math.sin(lon * DEG),
  y: Math.sin(lat * DEG),
  z: Math.cos(lat * DEG) * Math.cos(lon * DEG),
});

// evenly spread land points: fewer per row near the poles
const POINTS: Pt[] = (() => {
  const out: Pt[] = [];
  const step = 2;
  for (let lat = -84; lat <= 84; lat += step) {
    const lonStep = step / Math.max(Math.cos(lat * DEG), 0.14);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (isLand(lat, lon)) out.push(fromLatLon(lat, lon));
    }
  }
  return out;
})();

const HOME = fromLatLon(cfg.lat, cfg.lon);

const SPARKLES: [number, number, number][] = [
  [0.05, 0.14, 0],
  [0.95, 0.1, 1.3],
  [0.97, 0.55, 2.1],
  [0.08, 0.84, 0.7],
  [0.52, 0.03, 1.9],
  [0.86, 0.94, 2.8],
];

const pad = (n: number) => String(n).padStart(2, "0");

function formatClock(zone: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString("en-GB", { hour12: false });
  }
}

type MoonFrame = {
  state: MoonState;
  /** unit vector toward the Moon in the globe's frame */
  dir: Pt;
  /** two unit vectors spanning the Moon's orbital plane (dir and perp) */
  perp: Pt;
};

const cross = (a: Pt, b: Pt): Pt => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
const norm3 = (a: Pt): Pt => {
  const l = Math.hypot(a.x, a.y, a.z) || 1;
  return { x: a.x / l, y: a.y / l, z: a.z / l };
};

function computeMoon(now: Date): MoonFrame {
  const state = moonState(now);
  const dir = fromLatLon(state.subLat, state.subLon);

  // orbital plane normal from the Moon's motion over +/- 3 hours (equatorial inertial frame)
  const a = moonState(new Date(now.getTime() - 3 * 3600_000)).eci;
  const b = moonState(new Date(now.getTime() + 3 * 3600_000)).eci;
  const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // inertial -> Earth-fixed: rotate by Greenwich sidereal time, then into the globe's frame
  const theta = ((state.ra - state.subLon) % 360) * DEG; // = GMST
  const ex = n[0] * Math.cos(theta) + n[1] * Math.sin(theta);
  const ey = -n[0] * Math.sin(theta) + n[1] * Math.cos(theta);
  const normal = norm3({ x: ey, y: n[2], z: ex });
  const perp = norm3(cross(normal, dir));
  return { state, dir, perp };
}

/** Moon disc with the real phase: lit fraction and which side is lit. */
function drawMoonDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  illum: number,
  waxing: boolean,
  fg: string,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  if (!waxing) ctx.scale(-1, 1);
  ctx.globalAlpha = alpha;

  ctx.fillStyle = fg;
  ctx.globalAlpha = alpha * 0.14;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  const c = 1 - 2 * illum; // +1 new, 0 quarter, -1 full
  ctx.globalAlpha = alpha * 0.95;
  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false); // lit limb (right side)
  ctx.ellipse(0, 0, Math.max(0.001, Math.abs(c) * r), r, 0, Math.PI / 2, -Math.PI / 2, c > 0);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = alpha * 0.7;
  ctx.strokeStyle = fg;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * A spinning dotted globe with a pin on your hometown, the real Moon in its real position,
 * a live clock for your timezone and a "time on site" counter. Drag it to spin it.
 */
export function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState("--:--:--");
  const [session, setSession] = useState("00:00");
  const [moonLine, setMoonLine] = useState("");

  useEffect(() => {
    const started = Date.now();
    const tick = () => {
      setClock(formatClock(cfg.timezone));
      const s = Math.floor((Date.now() - started) / 1000);
      setSession(`${pad(Math.floor(s / 60))}:${pad(s % 60)}`);
      if (cfg.moon) {
        const now = new Date();
        const m = moonState(now);
        const h = moonHorizon(now, cfg.lat, cfg.lon);
        const place = cfg.city.split(",")[0].toLowerCase();
        setMoonLine(
          `${m.phaseName} · ${Math.round(m.illumination * 100)}% lit · ${
            h.alt >= 0
              ? `${Math.round(h.alt)}° above the ${compass(h.az)} horizon`
              : `below the horizon (${Math.round(-h.alt)}°)`
          } from ${place}`,
        );
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let rot = cfg.lon * DEG; // longitude facing the viewer
    let tilt = 20 * DEG;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let frame = 0;
    let fg = "#fff";
    let brand = "#19d99b";
    let font = "ui-monospace, monospace";
    let moon: MoonFrame | null = cfg.moon ? computeMoon(new Date()) : null;
    const moonTimer = cfg.moon
      ? window.setInterval(() => {
          moon = computeMoon(new Date());
        }, 5000)
      : 0;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = Math.max(160, r.width);
      h = Math.max(140, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (frame % 30 === 0) {
        const cs = getComputedStyle(canvas);
        fg = cs.color || fg;
        brand = cs.getPropertyValue("--brand").trim() || brand;
        font = cs.fontFamily || font;
      }
      frame += 1;

      if (!dragging) {
        vel *= Math.pow(0.04, dt);
        rot += (reduce ? 0 : 7 * DEG) * dt + vel * dt;
      }

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w * 0.3, h * 0.31);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;
      ctx.setLineDash([]);

      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const project = (p: Pt) => {
        const x1 = p.x * cosR - p.z * sinR;
        const z1 = p.x * sinR + p.z * cosR;
        const y2 = p.y * cosT - z1 * sinT;
        const z2 = p.y * sinT + z1 * cosT;
        return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
      };

      // the Moon's real orbit, drawn at a compressed scale (real distance is ~60 Earth radii)
      let moonScreen: { x: number; y: number; z: number } | null = null;
      let orbitK = 1.4;
      const drawOrbit = (front: boolean) => {
        if (!moon) return;
        ctx.save();
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 5]);
        ctx.globalAlpha = front ? 0.5 : 0.22;
        ctx.beginPath();
        let open = false;
        for (let a = 0; a <= Math.PI * 2 + 0.06; a += 0.06) {
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          const p = project({
            x: (moon.dir.x * ca + moon.perp.x * sa) * orbitK,
            y: (moon.dir.y * ca + moon.perp.y * sa) * orbitK,
            z: (moon.dir.z * ca + moon.perp.z * sa) * orbitK,
          });
          const isFront = p.z >= 0;
          const hidden = !isFront && Math.hypot(p.x - cx, p.y - cy) < R;
          if (isFront !== front || hidden) {
            open = false;
            continue;
          }
          if (!open) {
            ctx.moveTo(p.x, p.y);
            open = true;
          } else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.restore();
      };

      if (moon) {
        const t = Math.max(0, Math.min(1, (moon.state.distance - 56) / 8));
        orbitK = 1.3 + 0.25 * t;
        moonScreen = project({
          x: moon.dir.x * orbitK,
          y: moon.dir.y * orbitK,
          z: moon.dir.z * orbitK,
        });
      }

      drawOrbit(false);

      // faint limb
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // moon behind the globe (hidden when the globe covers it)
      const mr = Math.max(7, R * 0.11);
      const moonHidden =
        moonScreen && moonScreen.z < 0 && Math.hypot(moonScreen.x - cx, moonScreen.y - cy) < R + mr;
      if (moon && moonScreen && moonScreen.z < 0 && !moonHidden) {
        drawMoonDisc(ctx, moonScreen.x, moonScreen.y, mr, moon.state.illumination, moon.state.waxing, fg, 0.55);
      }

      // land as horizontal scan dashes
      for (const p of POINTS) {
        const q = project(p);
        if (q.z <= 0.02) continue;
        const sy = Math.round(q.y / 2) * 2;
        ctx.globalAlpha = 0.22 + 0.78 * q.z;
        ctx.fillRect(q.x - 1.3, sy, 2.8, 1);
      }
      ctx.globalAlpha = 1;

      drawOrbit(true);

      // moon in front of the globe
      if (moon && moonScreen && moonScreen.z >= 0) {
        drawMoonDisc(ctx, moonScreen.x, moonScreen.y, mr, moon.state.illumination, moon.state.waxing, fg, 1);
        ctx.globalAlpha = 0.8;
        ctx.font = `10px ${font}`;
        ctx.fillStyle = fg;
        ctx.fillText("moon", moonScreen.x + mr + 5, moonScreen.y + 3);
        ctx.globalAlpha = 1;
      }

      // sparkles
      for (const [sx, sy, phase] of SPARKLES) {
        const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(now / 700 + phase));
        const x = sx * w;
        const y = sy * h;
        ctx.globalAlpha = a;
        ctx.fillRect(x - 4, y, 9, 1);
        ctx.fillRect(x, y - 4, 1, 9);
      }
      ctx.globalAlpha = 1;

      // home pin
      const home = project(HOME);
      if (home.z > 0.05) {
        const pulse = ((now / 1000) % 1.6) / 1.6;
        ctx.strokeStyle = brand;
        ctx.globalAlpha = 1 - pulse;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(home.x, home.y, 3 + pulse * 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = Math.min(1, home.z * 2);
        ctx.fillStyle = brand;
        ctx.fillRect(home.x - 2.5, home.y - 2.5, 5, 5);
        ctx.strokeStyle = brand;
        ctx.beginPath();
        ctx.moveTo(home.x + 4, home.y - 4);
        ctx.lineTo(home.x + 22, home.y - 20);
        ctx.lineTo(home.x + 30, home.y - 20);
        ctx.stroke();
        ctx.font = `11px ${font}`;
        ctx.fillText(cfg.city.split(",")[0].toLowerCase(), home.x + 33, home.y - 16);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = fg;
      ctx.strokeStyle = fg;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(now);
      if (!reduce || dragging) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      kick();
    });
    ro.observe(wrap);
    resize();
    kick();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);
    const onVis = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVis);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      kick();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rot += dx * 0.009;
      vel = dx * 0.5;
      tilt = Math.max(-25 * DEG, Math.min(60 * DEG, tilt + dy * 0.006));
    };
    const up = () => {
      dragging = false;
      kick();
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(moonTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <figure className="relative mx-auto flex w-full max-w-[560px] flex-col gap-2 lg:mx-0">
      <div ref={wrapRef} className="relative aspect-[15/11] w-full">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`A spinning globe pinned on ${cfg.city}${cfg.moon ? ", with the real Moon in its current position" : ""}. Drag to rotate.`}
          className="absolute inset-0 cursor-grab touch-pan-y text-foreground active:cursor-grabbing"
        />
      </div>
      <figcaption
        data-no-scramble
        className="flex flex-col gap-1 text-[11px] text-muted-foreground"
      >
        <span className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <span className="flex flex-col gap-0.5 leading-tight">
            <span className="text-foreground">
              [ {cfg.timezoneLabel} <span className="tabular-nums">{clock}</span> ]
            </span>
            <span>
              {cfg.city.toLowerCase()} · on site <span className="tabular-nums">{session}</span>
            </span>
          </span>
          <span className="text-foreground">[ {cfg.caption} ]</span>
        </span>
        {cfg.moon && moonLine ? (
          <span className="leading-tight">
            <span aria-hidden="true">☾ </span>
            {moonLine}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
