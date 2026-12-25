import { arSA } from "@daypicker/react/locale";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Field, Form } from "../field";
import { DatePicker, type RootProps } from ".";

afterEach(cleanup);

const third = new Date(2026, 11, 3);
const hidden = () => document.querySelector('[data-part="date-picker-input"]') as HTMLInputElement;
const trigger = () => document.querySelector('[data-part="date-picker-trigger"]') as HTMLButtonElement;
const day = (name: RegExp) => screen.getByRole("button", { name });

function Picker(props: RootProps) {
  return (
    <DatePicker.Root {...props}>
      <DatePicker.Trigger>
        <DatePicker.Value />
      </DatePicker.Trigger>
      <DatePicker.Content>
        <DatePicker.Calendar today={new Date(2026, 11, 15)} />
      </DatePicker.Content>
    </DatePicker.Root>
  );
}

const choose = async (name: RegExp) => {
  fireEvent.click(trigger());
  await screen.findByRole("dialog", { name: "Choose a date" });
  await act(async () => fireEvent.click(day(name)));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
};

test("the core alone: a placeholder, then the chosen day, submitted as year-month-day", async () => {
  render(
    <form aria-label="trip">
      <Picker name="sailing" />
    </form>,
  );
  expect(trigger().textContent).toBe("Choose a date");
  expect(hidden().value).toBe("");
  await choose(/December 3\b/);
  expect(trigger().textContent).toBe("December 3, 2026");
  expect(new FormData(screen.getByRole("form") as HTMLFormElement).get("sailing")).toBe("2026-12-03");
});

test("the calendar opens on the month of the chosen day", async () => {
  render(<Picker defaultValue={new Date(2031, 4, 9)} />);
  fireEvent.click(trigger());
  expect(await screen.findByRole("grid", { name: "May 2031" })).toBeDefined();
});

test("controlled: the parent is told, and decides", async () => {
  const told: (Date | null)[] = [];
  const { rerender } = render(<Picker value={third} onValueChange={(next) => told.push(next)} />);
  await choose(/December 9\b/);
  expect(told).toEqual([new Date(2026, 11, 9)]);
  expect(hidden().value).toBe("2026-12-03");
  rerender(<Picker value={null} />);
  expect(hidden().value).toBe("");
});

test("pressing the chosen day lets it go, unless the date is required", async () => {
  render(<Picker defaultValue={third} />);
  await choose(/December 3.*selected/);
  expect(hidden().value).toBe("");
  cleanup();

  render(<Picker defaultValue={third} required />);
  await choose(/December 3.*selected/);
  expect(hidden().value).toBe("2026-12-03");
  expect(hidden().required).toBe(true);
});

test("the day is the one of the time zone, on the trigger and in the form", () => {
  render(<Picker value={new Date("2026-12-31T23:30:00Z")} timeZone="Pacific/Auckland" />);
  expect(trigger().textContent).toBe("January 1, 2027");
  expect(hidden().value).toBe("2027-01-01");
});

test("a locale words the date, in the calendar the month is drawn in", () => {
  render(<Picker value={third} locale={arSA} />);
  // ar-SA alone would write the Islamic date
  expect(trigger().textContent).toContain("ديسمبر");
});

test("an invalid date is no date", () => {
  render(<Picker value={new Date("not a date")} />);
  expect(trigger().textContent).toBe("Choose a date");
  expect(hidden().value).toBe("");
});

test("an aria-label keeps the date in the name, after it", () => {
  render(
    <DatePicker.Root value={third}>
      <DatePicker.Trigger aria-label="Sailing">
        <DatePicker.Value />
      </DatePicker.Trigger>
    </DatePicker.Root>,
  );
  const button = screen.getByRole("button");
  // jsdom does not follow a reference to itself, so the ids are what can be checked: itself first, then the date
  expect(button.getAttribute("aria-labelledby")).toBe(`${button.id} ${screen.getByText("December 3, 2026").id}`);
});

test("in a Field and a Form: labelled, required, and sent by its field's name", async () => {
  const sent: Record<string, unknown>[] = [];
  render(
    <Form onFormSubmit={(values) => sent.push(values)}>
      <Field.Root name="visit">
        <Field.Label>Visit</Field.Label>
        <Picker required />
        <Field.Error match="valueMissing">A visit needs a day.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  // named by the label and then by itself; jsdom leaves the second out, the browser tests read the whole name
  const button = screen.getByRole("button", { name: "Visit" });
  expect(button.getAttribute("aria-labelledby")).toBe(`${screen.getByText("Visit").id} ${button.id}`);
  await act(async () => fireEvent.click(screen.getByText("Send")));
  expect(sent).toEqual([]);
  expect(screen.getByText("A visit needs a day.")).toBeDefined();
  expect(button.getAttribute("aria-invalid")).toBe("true");
  expect(document.activeElement).toBe(button);

  await choose(/December 9\b/);
  expect(screen.queryByText("A visit needs a day.")).toBeNull();
  await act(async () => fireEvent.click(screen.getByText("Send")));
  expect(sent).toEqual([{ visit: "2026-12-09" }]);
});

test("a disabled Field shuts the picker and sends nothing", () => {
  render(
    <Field.Root disabled>
      <Picker defaultValue={third} />
    </Field.Root>,
  );
  expect(trigger().disabled).toBe(true);
  expect(hidden().disabled).toBe(true);
});

test("a part outside Root says so", () => {
  expect(() => render(<DatePicker.Value />)).toThrow("inside DatePicker.Root");
});
