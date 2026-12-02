"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { DecryptedText } from "./decrypted-text";
import {
  reducedMotion,
  scrambleNodes,
  textNodesIn,
  type ScrambleHandle,
} from "@/lib/scramble";
import { effects, globe, site } from "@/lib/site";

const BOOT_LINES = [
  `> boot ${site.host}.os`,
  `> mounting /home/${site.shortName.toLowerCase()}`,
  `> signal locked: ${globe.city.toLowerCase()}`,
  "> rendering portfolio ........ ok",
];

const HOVER_BLOCK =
  "a,button,h1,h2,h3,h4,h5,li,p,label,figcaption,dt,dd,th,td,summary,[data-hs]";

const pageRoots = () => [document.getElementById("content"), document.querySelector("footer")];

function caretNode(x: number, y: number): Text | null {
  const d = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null;
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
  };
  const node = d.caretPositionFromPoint
    ? d.caretPositionFromPoint(x, y)?.offsetNode
    : d.caretRangeFromPoint?.(x, y)?.startContainer;
  return node && node.nodeType === 3 ? (node as Text) : null;
}

/**
 * Three global effects, all built on the same text-scramble as the "Prince Sahani" load effect:
 *  1. an intro screen on the first visit of a session (black screen, boot lines, then the page appears)
 *  2. page transitions: the old page's text turns to noise, the name is written, the new page decrypts in
 *  3. hovering text re-scrambles it
 */
export function PageFx() {
  const pathname = usePathname();
  const router = useRouter();

  const [bootActive, setBootActive] = useState(effects.intro);
  const [exiting, setExiting] = useState(false);
  const [step, setStep] = useState(0);
  const [pt, setPt] = useState({ on: false, key: 0 });

  const busy = useRef(false);
  const bootRunning = useRef(false);
  const firstPath = useRef(true);
  const timers = useRef<number[]>([]);
  const running = useRef<ScrambleHandle | null>(null);

  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const scrambleIn = useCallback((duration = 750) => {
    if (reducedMotion()) return;
    running.current?.cancel();
    running.current = scrambleNodes(textNodesIn(pageRoots()), { mode: "in", duration });
  }, []);

  // 1) intro screen
  useEffect(() => {
    const root = document.documentElement;
    if (!effects.intro || root.classList.contains("no-boot") || reducedMotion()) {
      // The overlay is rendered during SSR; this effect removes it on mount when it must not run.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBootActive(false);
      root.classList.remove("booting");
      return;
    }
    bootRunning.current = true;

    const exit = () => {
      if (!bootRunning.current) return;
      bootRunning.current = false;
      setExiting(true);
      root.classList.remove("booting");
      window.dispatchEvent(new Event("boot:done"));
      scrambleIn(950);
      try {
        sessionStorage.setItem("boot", "1");
      } catch {
        /* storage can be blocked */
      }
      later(650, () => setBootActive(false));
    };

    BOOT_LINES.forEach((_, i) => later(250 + i * 330, () => setStep(i + 1)));
    later(250 + BOOT_LINES.length * 330 + 150, () => setStep(BOOT_LINES.length + 1));
    later(2850, exit);

    const skip = () => exit();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    const pending = timers.current;
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [later, scrambleIn]);

  // 2) page transitions
  const go = useCallback(
    (href: string) => {
      busy.current = true;
      setPt((p) => ({ on: true, key: p.key + 1 }));
      running.current?.cancel(false);
      running.current = scrambleNodes(textNodesIn(pageRoots()), { mode: "out", duration: 380 });
      later(430, () => router.push(href));
      later(3200, () => {
        if (!busy.current) return;
        running.current?.cancel(true);
        setPt((p) => ({ ...p, on: false }));
        busy.current = false;
      });
    },
    [later, router],
  );

  useEffect(() => {
    // No name-writing / text-scramble transition: pages navigate instantly.
    if (!effects.pageTransition) return;
    if (firstPath.current) {
      firstPath.current = false;
      if (!bootRunning.current) scrambleIn(700);
      return;
    }
    if (busy.current) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          scrambleIn(850);
          setPt((p) => ({ ...p, on: false }));
          later(900, () => {
            busy.current = false;
          });
        }),
      );
    } else {
      scrambleIn(600);
    }
  }, [pathname, scrambleIn, later]);

  useEffect(() => {
    if (!effects.pageTransition || reducedMotion()) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      if (a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page / #hash
      event.preventDefault();
      if (busy.current) return;
      go(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [go]);

  // 3) hover scramble
  useEffect(() => {
    if (!effects.hoverScramble || reducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const recent = new WeakMap<Element, number>();

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.buttons) return;
      if (busy.current || document.documentElement.classList.contains("booting")) return;
      const el = (event.target as Element | null)?.closest?.(HOVER_BLOCK);
      if (!el) return;
      const now = performance.now();
      if (now - (recent.get(el) ?? 0) < 900) return;

      let nodes = textNodesIn([el]);
      if (nodes.length === 0) return;
      let total = nodes.reduce((n, t) => n + (t.nodeValue?.length ?? 0), 0);
      if (total > 140) {
        // long paragraph: only scramble the line under the pointer
        const hit = caretNode(event.clientX, event.clientY);
        nodes = hit && nodes.includes(hit) ? [hit] : nodes.slice(0, 1);
        total = nodes[0].nodeValue?.length ?? 0;
      }
      recent.set(el, now);
      scrambleNodes(nodes, {
        mode: "in",
        duration: Math.min(650, 220 + total * 14),
        wave: false,
      });
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    return () => document.removeEventListener("pointerover", onOver);
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  return (
    <>
      {bootActive ? (
        <div
          id="boot"
          aria-hidden="true"
          data-no-scramble
          className={`boot-overlay ${exiting ? "boot-exit" : ""}`}
        >
          <div className="flex w-full flex-col items-center px-6">
            <div className="flex w-full max-w-md flex-col gap-1 text-xs sm:text-sm">
              {BOOT_LINES.slice(0, step).map((line) => (
                <span key={line} className="boot-line text-[#8ff5cf]">
                  {line}
                </span>
              ))}
              {step <= BOOT_LINES.length ? <span className="cursor-block" /> : null}
            </div>
            {step > BOOT_LINES.length ? (
              <p className="mt-6 whitespace-nowrap text-center font-space text-2xl font-bold tracking-tight text-white sm:text-4xl">
                <DecryptedText text={`[ ${site.name} ]`} animateOn="mount" duration={1000} immediate />
              </p>
            ) : null}
            <div className="boot-bar mt-8 w-full max-w-md">
              <span />
            </div>
          </div>
        </div>
      ) : null}

      {effects.pageTransition ? (
        <div className={`pt-overlay ${pt.on ? "on" : ""}`} aria-hidden="true" data-no-scramble>
          <p className="font-space text-2xl font-bold tracking-tight sm:text-4xl">
            <DecryptedText
              key={pt.key}
              text={`[ ${site.name} ]`}
              animateOn="mount"
              duration={650}
              immediate
            />
          </p>
        </div>
      ) : null}
    </>
  );
}
