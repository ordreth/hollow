import { CSPProvider } from "@base-ui/react/csp-provider";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ScrollArea } from ".";

afterEach(cleanup);

const styles = () => [...document.querySelectorAll("style")].filter((style) => style.textContent?.includes("base-ui"));
const part = (name: string) => document.querySelector(`[data-part="scroll-area-${name}"]`);

// jsdom lays nothing out, so nothing overflows: the scrollbars are asked to stay
const area = (
  <ScrollArea.Root className="mine">
    <ScrollArea.Viewport role="region" aria-label="Log" data-testid="viewport">
      <ScrollArea.Content>Day one</ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar keepMounted>
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Scrollbar orientation="horizontal" keepMounted className="across">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
);

// first: React keeps one such element per document, so it would be the one an earlier test made
test("Base UI's style element carries the nonce of its CSPProvider", () => {
  render(<CSPProvider nonce="abc123">{area}</CSPProvider>);
  expect(styles().map((style) => style.getAttribute("nonce"))).toEqual(["abc123"]);
});

test("the core alone names its parts, passes props on, and hides the scrollbars from screen readers", () => {
  render(area);
  expect(part("root")?.className).toContain("mine");
  expect(screen.getByRole("region", { name: "Log" })).toBe(screen.getByTestId("viewport"));
  expect(screen.getByTestId("viewport").getAttribute("data-part")).toBe("scroll-area-viewport");
  expect(part("content")?.textContent).toBe("Day one");
  const bars = document.querySelectorAll('[data-part="scroll-area-scrollbar"]');
  expect([...bars].map((bar) => bar.getAttribute("data-orientation"))).toEqual(["vertical", "horizontal"]);
  for (const bar of bars) expect(bar.getAttribute("aria-hidden")).toBe("true");
  expect(bars[1]?.className).toContain("across");
  expect(document.querySelectorAll('[data-part="scroll-area-thumb"]')).toHaveLength(2);
});

test("while nothing overflows there is no Tab stop and no scrollbar", () => {
  render(
    <ScrollArea.Root>
      <ScrollArea.Viewport data-testid="viewport">
        <ScrollArea.Content>Short</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>,
  );
  expect(screen.getByTestId("viewport").tabIndex).toBe(-1);
  expect(part("scrollbar")).toBeNull();
});
