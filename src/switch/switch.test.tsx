import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { Switch } from ".";
import { CheckIcon } from "./icons";

afterEach(cleanup);

const control = (name: string) => screen.getByRole("switch", { name });
const checked = (name: string) => control(name).getAttribute("aria-checked");
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const send = () => press(screen.getByRole("button", { name: "Send" }));
const described = (element: Element) =>
  (element.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent);

test("the core alone names its parts, turns, and keeps the sign out of the name", async () => {
  const seen: boolean[] = [];
  render(
    // biome-ignore lint/a11y/noLabelWithoutControl: the switch inside is the control
    <label>
      <Switch.Root onCheckedChange={(next) => seen.push(next)}>
        <Switch.Thumb>
          <CheckIcon />
        </Switch.Thumb>
      </Switch.Root>
      Lamp
    </label>,
  );
  const lamp = control("Lamp");
  expect(lamp.dataset.part).toBe("switch-root");
  expect(lamp.hasAttribute("data-switch")).toBe(true);
  const thumb = lamp.querySelector('[data-part="switch-thumb"]');
  expect(thumb?.getAttribute("aria-hidden")).toBe("true");
  expect(thumb?.hasAttribute("data-unchecked")).toBe(true);

  await press(screen.getByText("Lamp"));
  expect(checked("Lamp")).toBe("true");
  expect(thumb?.hasAttribute("data-checked")).toBe(true);
  await press(lamp);
  expect(checked("Lamp")).toBe("false");
  expect(seen).toEqual([true, false]);
});

test("a required one in a Field is named, described, checked and sent", async () => {
  let sent: unknown;
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Field.Root name="pump">
        <Field.Label>
          <Switch.Root required>
            <Switch.Thumb />
          </Switch.Root>
          Pump
        </Field.Label>
        <Field.Description>Air for the deep end.</Field.Description>
        <Field.Error match="valueMissing">Start it first.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  expect(described(control("Pump"))).toEqual(["Air for the deep end."]);

  await send();
  expect(sent).toBeUndefined();
  expect(control("Pump").getAttribute("aria-invalid")).toBe("true");
  expect(described(control("Pump")).sort()).toEqual(["Air for the deep end.", "Start it first."]);
  expect(document.activeElement).toBe(control("Pump"));

  await press(control("Pump"));
  expect(control("Pump").hasAttribute("aria-invalid")).toBe(false);
  await send();
  expect(sent).toEqual({ pump: true });
});

test("a native form gets value when it is on and uncheckedValue when it is off", async () => {
  render(
    <form aria-label="Plain">
      <Switch.Root aria-label="Radio" name="radio" value="yes" uncheckedValue="no">
        <Switch.Thumb />
      </Switch.Root>
    </form>,
  );
  const data = () => new FormData(screen.getByRole("form", { name: "Plain" }) as HTMLFormElement).getAll("radio");
  expect(data()).toEqual(["no"]);
  await press(control("Radio"));
  expect(data()).toEqual(["yes"]);
});

test("a disabled Fieldset disables the fields in it, and their switches", async () => {
  render(
    <Fieldset.Root disabled>
      <Fieldset.Legend>Closed</Fieldset.Legend>
      <Field.Root name="one">
        <Field.Label>
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          Siren
        </Field.Label>
      </Field.Root>
    </Fieldset.Root>,
  );
  expect(control("Siren").getAttribute("aria-disabled")).toBe("true");
  await press(control("Siren"));
  expect(checked("Siren")).toBe("false");
});

test("a read only one does not turn", async () => {
  render(
    <Switch.Root aria-label="Fixed" readOnly defaultChecked>
      <Switch.Thumb />
    </Switch.Root>,
  );
  await press(control("Fixed"));
  expect(checked("Fixed")).toBe("true");
});
