import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Meter, type RootProps } from ".";

afterEach(cleanup);

function Gauge(props: RootProps) {
  return (
    <Meter.Root {...props}>
      <Meter.Label>Storage</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}

const gauge = () => screen.getByRole("meter", { name: "Storage" });
const part = (name: string) => document.querySelector<HTMLElement>(`[data-part="meter-${name}"]`);
const said = () => ["aria-valuenow", "aria-valuetext"].map((name) => gauge().getAttribute(name));

test("the core alone names its parts and says how much there is", () => {
  render(<Gauge value={64} />);
  for (const name of ["root", "label", "value", "track", "indicator"]) expect(part(name), name).not.toBeNull();
  expect(said()).toEqual(["64", "64%"]);
  expect(part("value")?.textContent).toBe("64%");
  expect(part("value")?.getAttribute("aria-hidden")).toBe("true");
  expect(part("indicator")?.style.width).toBe("64%");
});

test("its own range, format and words, and nothing beyond the range", () => {
  const { rerender } = render(<Gauge value={48} min={32} max={64} />);
  expect(said()).toEqual(["48", "50%"]);
  expect(gauge().getAttribute("aria-valuemin")).toBe("32");
  expect(gauge().getAttribute("aria-valuemax")).toBe("64");
  rerender(<Gauge value={48} max={64} format={{}} locale="en-US" getAriaValueText={(text) => `${text} of 64 GB`} />);
  expect(said()).toEqual(["48", "48 of 64 GB"]);
  rerender(<Gauge value={-5} />);
  expect(said()).toEqual(["0", "0%"]);
  expect(part("indicator")?.style.width).toBe("0%");
});

test("props, ref and render reach Base UI", () => {
  const ref = createRef<HTMLDivElement>();
  render(<Meter.Root value={1} ref={ref} className="mine" aria-label="Alone" render={<section />} />);
  const alone = screen.getByRole("meter", { name: "Alone" });
  expect(ref.current).toBe(alone);
  expect(alone.tagName).toBe("SECTION");
  expect(alone.className).toBe("mine");
});
