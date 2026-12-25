import { DirectionProvider } from "@base-ui/react/direction-provider";
import { DayButton, type DayButtonProps } from "@daypicker/react";
import { pt } from "@daypicker/react/locale";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Calendar } from ".";

afterEach(cleanup);

const Marked = (props: DayButtonProps) => <DayButton {...props} title="mine" />;

const december = { defaultMonth: new Date(2026, 11), today: new Date(2026, 11, 15) };
const day = (name: RegExp) => screen.getByRole("button", { name });
const cell = (name: RegExp) => day(name).closest("td") as HTMLElement;
const all = (part: string) => [...document.querySelectorAll(`[data-part="calendar-${part}"]`)];

test("the core alone names its parts, its grid and its days", () => {
  render(<Calendar mode="single" {...december} />);
  expect(screen.getByRole("grid", { name: "December 2026" })).toBeDefined();
  expect(day(/^Today, Tuesday, December 15, 2026$/)).toBeDefined();
  for (const part of ["root", "months", "month", "nav", "previous", "next", "caption", "grid", "weekdays", "week"])
    expect(all(part).length, part).toBeGreaterThan(0);
  expect(all("day-button")).toHaveLength(31);
});

test("the engine keeps the choice without onSelect, and hands it over with it", () => {
  render(<Calendar mode="single" {...december} />);
  fireEvent.click(day(/December 3\b/));
  expect(cell(/December 3\b/).getAttribute("aria-selected")).toBe("true");
  cleanup();

  const given: (Date | undefined)[] = [];
  render(<Calendar mode="single" {...december} selected={undefined} onSelect={(date) => given.push(date)} />);
  fireEvent.click(day(/December 3\b/));
  expect(given).toEqual([new Date(2026, 11, 3)]);
  expect(cell(/December 3\b/).getAttribute("aria-selected")).toBeNull();
});

test("the ends and the middle of a range are marked", () => {
  render(<Calendar mode="range" {...december} selected={{ from: new Date(2026, 11, 7), to: new Date(2026, 11, 9) }} />);
  expect(cell(/December 7\b/).hasAttribute("data-range-start")).toBe(true);
  expect(cell(/December 8\b/).hasAttribute("data-range-middle")).toBe(true);
  expect(cell(/December 9\b/).hasAttribute("data-range-end")).toBe(true);
  expect(cell(/December 10\b/).hasAttribute("data-range-end")).toBe(false);
});

test("the engine's own props pass: matchers and a locale", () => {
  render(<Calendar mode="single" {...december} locale={pt} disabled={{ dayOfWeek: [0] }} />);
  expect(screen.getByRole("grid", { name: "dezembro 2026" })).toBeDefined();
  expect((day(/, 6 de dezembro/) as HTMLButtonElement).disabled).toBe(true);
});

test("signs go in their slots, hidden from readers", () => {
  render(
    <Calendar
      {...december}
      captionLayout="dropdown"
      previousIcon={<i>before</i>}
      nextIcon={<i>after</i>}
      dropdownIcon={<i>open</i>}
    />,
  );
  const icons = all("icon");
  expect(icons.map((icon) => icon.textContent)).toEqual(["before", "after", "open", "open"]);
  for (const icon of icons) expect(icon.getAttribute("aria-hidden")).toBe("true");
  expect(screen.getByRole("button", { name: "Go to the Previous Month" })).toBeDefined();
});

test("a component of your own takes the place of the engine's, and is still named", () => {
  render(<Calendar mode="single" {...december} components={{ DayButton: Marked }} />);
  const button = day(/December 3\b/);
  expect(button.title).toBe("mine");
  expect(button.getAttribute("data-part")).toBe("calendar-day-button");
});

test("right to left from the DirectionProvider, and nothing said otherwise", () => {
  render(<Calendar {...december} />);
  expect(document.querySelector('[data-part="calendar-root"]')?.hasAttribute("dir")).toBe(false);
  cleanup();
  render(
    <DirectionProvider direction="rtl">
      <Calendar {...december} />
    </DirectionProvider>,
  );
  expect(document.querySelector('[data-part="calendar-root"]')?.getAttribute("dir")).toBe("rtl");
});
