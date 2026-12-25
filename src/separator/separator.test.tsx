import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Separator } from ".";

afterEach(cleanup);

test("the core alone names its part, says which way it lies and lets the app have the ref", () => {
  const ref = createRef<HTMLDivElement>();
  render(<Separator ref={ref} />);
  const line = screen.getByRole("separator");
  expect(ref.current).toBe(line);
  expect(line.dataset.part).toBe("separator-root");
  expect(line.getAttribute("aria-orientation")).toBe("horizontal");
  expect(line.dataset.orientation).toBe("horizontal");
});

test("an upright one says so, and takes a name and another element", () => {
  render(<Separator orientation="vertical" aria-label="End of tools" render={<span />} />);
  const line = screen.getByRole("separator", { name: "End of tools" });
  expect(line.tagName).toBe("SPAN");
  expect(line.getAttribute("aria-orientation")).toBe("vertical");
  expect(line.dataset.orientation).toBe("vertical");
  expect(line.hasAttribute("tabindex")).toBe(false);
});

test("one that is only decoration can be kept from being read", () => {
  render(<Separator aria-hidden="true" />);
  expect(screen.queryByRole("separator")).toBeNull();
});
