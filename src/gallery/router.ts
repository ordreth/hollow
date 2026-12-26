import { type MouseEvent, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// One page, addressed by its hash: "#/select" is the page of Select, anything else is home.
const subscribe = (changed: () => void) => {
  addEventListener("hashchange", changed);
  return () => removeEventListener("hashchange", changed);
};

export const useRoute = (): string => useSyncExternalStore(subscribe, () => location.hash.replace(/^#\/?/, ""));

export const reducedMotion = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function navigate(slug: string): void {
  const go = () => {
    history.pushState(null, "", `#/${slug}`);
    dispatchEvent(new HashChangeEvent("hashchange"));
    scrollTo({ top: 0, behavior: "instant" });
  };
  if (!document.startViewTransition || reducedMotion()) go();
  else document.startViewTransition(() => flushSync(go));
}

/** Props of a link to a page, so that it opens with the transition and still works as a link. */
export const link = (slug: string) => ({
  href: `#/${slug}`,
  onClick: (event: MouseEvent) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    navigate(slug);
  },
});

export const scrollToSection = (id: string): void =>
  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" });

/** A section of the home page, from anywhere in the gallery. */
export function toHome(id: string): void {
  if (location.hash.replace(/^#\/?/, "")) navigate("");
  setTimeout(() => scrollToSection(id), 50);
}
