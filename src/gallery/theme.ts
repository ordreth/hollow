import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { reducedMotion } from "./router";

type Scheme = "light" | "dark";

const system = matchMedia("(prefers-color-scheme: dark)");
let chosen: Scheme | null = null;
const current = (): Scheme => chosen ?? (system.matches ? "dark" : "light");
const apply = () => {
  document.documentElement.dataset.scheme = current();
};

// before the first paint, and again whenever the system changes its mind
apply();
system.addEventListener("change", apply);

const subscribe = (changed: () => void) => {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: ["data-scheme"] });
  return () => observer.disconnect();
};

export const useScheme = (): Scheme => useSyncExternalStore(subscribe, current);

/** Switches light and dark; the new one opens as a circle from the point given. */
export function toggleScheme(x = innerWidth, y = 0): void {
  const swap = () => {
    chosen = current() === "dark" ? "light" : "dark";
    apply();
  };
  if (!document.startViewTransition || reducedMotion()) {
    swap();
    return;
  }
  const root = document.documentElement;
  root.dataset.wipe = "";
  const transition = document.startViewTransition(() => flushSync(swap));
  transition.ready.then(() => {
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: "cubic-bezier(0.6, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
  transition.finished.finally(() => delete root.dataset.wipe);
}
