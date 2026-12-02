/** Run `cb` once the intro screen has finished (or straight away when there is none). */
export function whenBootDone(cb: () => void) {
  if (typeof document === "undefined") return () => {};
  if (!document.documentElement.classList.contains("booting")) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("boot:done", handler, { once: true });
  return () => window.removeEventListener("boot:done", handler);
}
