// Scrambles the text nodes of a page (or one element) into random glyphs and back, the same
// look as the "Prince Sahani" load effect. Text is only ever swapped in place, so the layout
// never shifts, and the original text is always restored.

const GLYPHS = "!<>-_\\/[]{}=+*^?#0123456789abcdefABCDEF";
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "CANVAS", "SELECT", "OPTION"]);
const EXCLUDE = "[data-no-scramble],[data-decrypt],[role=dialog],[contenteditable=true]";

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function textNodesIn(roots: (Element | null)[]): Text[] {
  const out: Text[] = [];
  for (const root of roots) {
    if (!root) continue;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const value = node.nodeValue;
        if (!value || !value.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || SKIP_TAGS.has(parent.tagName) || parent.closest(EXCLUDE)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n = walker.nextNode();
    while (n) {
      out.push(n as Text);
      n = walker.nextNode();
    }
  }
  return out;
}

const randomise = (text: string, realCount: number) => {
  let s = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    s += i < realCount || ch === " " || ch === "\n" || ch === "\u00a0"
      ? ch
      : GLYPHS[(Math.random() * GLYPHS.length) | 0];
  }
  return s;
};

export type ScrambleOptions = {
  /** "in": random -> real text. "out": real text -> random. */
  mode: "in" | "out";
  duration: number;
  /** stagger the effect from the top of the screen to the bottom */
  wave?: boolean;
};

export type ScrambleHandle = {
  finished: Promise<void>;
  /** stop now; `restore` puts the original text back */
  cancel: (restore?: boolean) => void;
};

export function scrambleNodes(nodes: Text[], { mode, duration, wave = true }: ScrambleOptions): ScrambleHandle {
  const vh = window.innerHeight || 800;
  const items = nodes.map((node) => {
    const parent = node.parentElement;
    const top = parent ? parent.getBoundingClientRect().top : 0;
    const delay = wave ? Math.min(1, Math.max(0, top / vh)) * duration * 0.4 : 0;
    const orig = node.nodeValue ?? "";
    return { node, orig, last: orig, delay, active: true };
  });

  const nodeDuration = duration * (wave ? 0.6 : 1);
  const start = performance.now();
  let raf = 0;
  let cancelled = false;
  let resolveDone: () => void = () => {};
  const finished = new Promise<void>((resolve) => {
    resolveDone = resolve;
  });

  const restoreAll = () => {
    for (const it of items) {
      if (it.node.nodeValue === it.last) it.node.nodeValue = it.orig;
    }
  };

  const tick = (now: number) => {
    if (cancelled) return;
    const t = now - start;
    let pending = false;
    for (const it of items) {
      if (!it.active) continue;
      // something else (React) changed this text: leave it alone
      if (it.node.nodeValue !== it.last) {
        it.active = false;
        continue;
      }
      const p = Math.min(1, Math.max(0, (t - it.delay) / nodeDuration));
      if (p < 1) pending = true;
      const real = mode === "in" ? Math.floor(p * it.orig.length) : Math.floor((1 - p) * it.orig.length);
      const next = mode === "in" && p >= 1 ? it.orig : randomise(it.orig, real);
      if (mode === "out" && p <= 0) continue;
      if (next !== it.last) {
        it.node.nodeValue = next;
        it.last = next;
      }
    }
    if (pending) {
      raf = requestAnimationFrame(tick);
    } else {
      if (mode === "in") restoreAll();
      resolveDone();
    }
  };
  raf = requestAnimationFrame(tick);

  return {
    finished,
    cancel(restore = true) {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (restore) restoreAll();
      resolveDone();
    },
  };
}
