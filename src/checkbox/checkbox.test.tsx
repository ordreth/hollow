import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, expect, test } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { Checkbox } from ".";
import { CheckIcon } from "./icons";

afterEach(cleanup);

const box = (name: string) => screen.getByRole("checkbox", { name });
const checked = (name: string) => box(name).getAttribute("aria-checked");
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const send = () => press(screen.getByRole("button", { name: "Send" }));
const described = (control: Element) =>
  (control.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent);

test("the core alone names its parts, ticks, and places the sign", async () => {
  const seen: boolean[] = [];
  render(
    // biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control
    <label>
      <Checkbox.Root indicator={<CheckIcon />} onCheckedChange={(next) => seen.push(next)} />
      Maps
    </label>,
  );
  const maps = box("Maps");
  expect(maps.dataset.part).toBe("checkbox-root");
  expect(maps.hasAttribute("data-checkbox")).toBe(true);
  expect(maps.querySelector('[data-part="checkbox-indicator"]')).toBeNull();

  await press(screen.getByText("Maps"));
  expect(checked("Maps")).toBe("true");
  const indicator = maps.querySelector('[data-part="checkbox-indicator"]');
  expect(indicator?.getAttribute("aria-hidden")).toBe("true");
  expect(indicator?.querySelector("svg")).not.toBeNull();
  await press(maps);
  expect(checked("Maps")).toBe("false");
  expect(seen).toEqual([true, false]);
});

test("a mixed box says so, sign or no sign", () => {
  render(<Checkbox.Root aria-label="Some" indeterminate />);
  expect(checked("Some")).toBe("mixed");
  const indicator = box("Some").querySelector('[data-part="checkbox-indicator"]');
  expect(indicator?.hasAttribute("data-indeterminate")).toBe(true);
});

test("a required box in a Field is named, described, checked and sent", async () => {
  let sent: unknown;
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Field.Root name="terms">
        <Field.Label>
          <Checkbox.Root required />
          Rules
        </Field.Label>
        <Field.Description>Short ones.</Field.Description>
        <Field.Error match="valueMissing">Accept them first.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  expect(described(box("Rules"))).toEqual(["Short ones."]);

  await send();
  expect(sent).toBeUndefined();
  expect(box("Rules").getAttribute("aria-invalid")).toBe("true");
  expect(described(box("Rules")).sort()).toEqual(["Accept them first.", "Short ones."]);
  expect(document.activeElement).toBe(box("Rules"));

  await press(box("Rules"));
  expect(box("Rules").hasAttribute("aria-invalid")).toBe(false);
  await send();
  expect(sent).toEqual({ terms: true });
});

function Gear({ onSend }: { onSend: (values: Record<string, unknown>) => void }) {
  return (
    <Form onFormSubmit={onSend}>
      <Field.Root name="gear" validate={(value) => ((value as string[]).length ? null : "Take something.")}>
        <Fieldset.Root render={<Checkbox.Group />}>
          <Fieldset.Legend>Gear</Fieldset.Legend>
          {["rope", "lamp"].map((value) => (
            <Field.Item key={value}>
              <Field.Label>
                <Checkbox.Root value={value} />
                {value}
              </Field.Label>
              <Field.Description>About the {value}.</Field.Description>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Error />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>
  );
}

test("a group in a Field is named by the legend, checked as one and sent as a list", async () => {
  const sent: unknown[] = [];
  render(<Gear onSend={(values) => sent.push(values)} />);
  const group = screen.getByRole("group", { name: "Gear" });
  expect(group.hasAttribute("data-checkbox-group")).toBe(true);
  expect(described(box("rope"))).toContain("About the rope.");
  expect(described(box("lamp"))).toContain("About the lamp.");

  await send();
  expect(screen.getByText("Take something.")).toBeTruthy();
  expect(document.activeElement).toBe(box("rope"));

  await press(box("lamp"));
  expect(screen.queryByText("Take something.")).toBeNull();
  await send();
  expect(sent).toEqual([{ gear: ["lamp"] }]);
});

const depths = ["pool", "shaft", "sump"];

function Parent({ disabled, onSend }: { disabled?: string; onSend?: (values: Record<string, unknown>) => void }) {
  const [value, setValue] = useState<string[]>([]);
  return (
    <Form onFormSubmit={onSend}>
      <Field.Root name="depths">
        <Checkbox.Group aria-label="Depths" allValues={depths} value={value} onValueChange={setValue}>
          {/* biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control */}
          <label>
            <Checkbox.Root parent />
            all
          </label>
          {depths.map((depth) => (
            // biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control
            <label key={depth}>
              <Checkbox.Root value={depth} disabled={depth === disabled} />
              {depth}
            </label>
          ))}
        </Checkbox.Group>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>
  );
}

test("a parent ticks all, none, and goes back to the mixed choice, and is not sent itself", async () => {
  const sent: unknown[] = [];
  render(<Parent onSend={(values) => sent.push(values)} />);
  const states = () => ["all", ...depths].map(checked);

  await press(box("shaft"));
  expect(states()).toEqual(["mixed", "false", "true", "false"]);
  await press(box("all"));
  expect(states()).toEqual(["true", "true", "true", "true"]);
  await press(box("all"));
  expect(states()).toEqual(["false", "false", "false", "false"]);
  await press(box("all"));
  expect(states()).toEqual(["mixed", "false", "true", "false"]);
  await send();
  expect(sent).toEqual([{ depths: ["shaft"] }]);
});

test("a parent leaves a disabled box as it is", async () => {
  render(<Parent disabled="sump" />);
  await press(box("all"));
  expect(["all", ...depths].map(checked)).toEqual(["mixed", "true", "true", "false"]);
});

test("a disabled Fieldset disables the fields in it, and their boxes", async () => {
  render(
    <Fieldset.Root disabled>
      <Fieldset.Legend>Closed</Fieldset.Legend>
      <Field.Root name="one">
        <Field.Label>
          <Checkbox.Root />
          Alone
        </Field.Label>
      </Field.Root>
      <Field.Root name="many">
        <Checkbox.Group aria-label="Many">
          <Field.Item>
            <Field.Label>
              <Checkbox.Root value="a" />
              Grouped
            </Field.Label>
          </Field.Item>
        </Checkbox.Group>
      </Field.Root>
    </Fieldset.Root>,
  );
  for (const name of ["Alone", "Grouped"]) {
    expect(box(name).getAttribute("aria-disabled")).toBe("true");
    await press(box(name));
    expect(checked(name)).toBe("false");
  }
});

test("a read only box does not change", async () => {
  render(<Checkbox.Root aria-label="Fixed" readOnly defaultChecked />);
  await press(box("Fixed"));
  expect(checked("Fixed")).toBe("true");
});
