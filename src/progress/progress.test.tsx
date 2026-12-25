import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Progress, type RootProps } from ".";

afterEach(cleanup);

function Bar(props: RootProps) {
  return (
    <Progress.Root {...props}>
      <Progress.Label>Upload</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

const bar = () => screen.getByRole("progressbar", { name: "Upload" });
const part = (name: string) => document.querySelector<HTMLElement>(`[data-part="progress-${name}"]`);
const said = () => ["aria-valuenow", "aria-valuetext"].map((name) => bar().getAttribute(name));

test("the core alone names its parts and says how far it got", () => {
  const { rerender } = render(<Bar value={40} />);
  for (const name of ["root", "label", "value", "track", "indicator"]) expect(part(name), name).not.toBeNull();
  expect(said()).toEqual(["40", "40%"]);
  expect(part("value")?.textContent).toBe("40%");
  expect(part("value")?.getAttribute("aria-hidden")).toBe("true");
  expect(part("indicator")?.style.width).toBe("40%");
  expect(bar().hasAttribute("data-progressing")).toBe(true);

  rerender(<Bar value={100} />);
  expect(bar().hasAttribute("data-complete")).toBe(true);
  expect(part("indicator")?.style.width).toBe("100%");
});

test("a value of null is not known: no number, no width", () => {
  render(<Bar value={null} />);
  expect(said()).toEqual([null, "indeterminate progress"]);
  expect(part("value")?.textContent).toBe("");
  expect(part("indicator")?.getAttribute("style")).toBeNull();
  expect(part("indicator")?.hasAttribute("data-indeterminate")).toBe(true);
});

test("its own range, format and words", () => {
  const { rerender } = render(<Bar value={3} min={1} max={5} />);
  expect(said()).toEqual(["3", "50%"]);
  rerender(<Bar value={3} max={8} format={{}} locale="en-US" getAriaValueText={(text) => `${text} of 8`} />);
  expect(said()).toEqual(["3", "3 of 8"]);
  // beyond the range it stops at its end
  rerender(<Bar value={140} />);
  expect(said()).toEqual(["100", "100%"]);
});

test("props, ref and render reach Base UI", () => {
  const ref = createRef<HTMLDivElement>();
  render(<Progress.Root value={1} ref={ref} className="mine" aria-label="Alone" render={<section />} />);
  const alone = screen.getByRole("progressbar", { name: "Alone" });
  expect(ref.current).toBe(alone);
  expect(alone.tagName).toBe("SECTION");
  expect(alone.className).toBe("mine");
});
