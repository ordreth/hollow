import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { RadioGroup, type RootProps } from ".";

afterEach(cleanup);

const radio = (name: string) => screen.getByRole("radio", { name });
const press = async (element: Element) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const checked = () => screen.getAllByRole("radio").map((each) => each.getAttribute("aria-checked"));
const described = (control: Element) =>
  (control.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent);

function Plans(props: RootProps<string>) {
  return (
    <Field.Root name="plan">
      <Fieldset.Root render={<RadioGroup.Root {...props} />}>
        <Fieldset.Legend>Plan</Fieldset.Legend>
        {["Free", "Paid"].map((name) => (
          <Field.Item key={name}>
            <Field.Label>
              <RadioGroup.Item value={name} />
              {name}
            </Field.Label>
            <Field.Description>{name} help</Field.Description>
          </Field.Item>
        ))}
      </Fieldset.Root>
      <Field.Error match="valueMissing">Pick a plan.</Field.Error>
    </Field.Root>
  );
}

test("the core alone names the group and each choice, and chooses by a press", async () => {
  const seen: string[] = [];
  render(<Plans onValueChange={(value) => seen.push(value)} />);
  const group = screen.getByRole("radiogroup", { name: "Plan" });
  expect(group.dataset.radioGroup).toBe("");
  // the Fieldset that renders it keeps its own part name
  expect(group.dataset.part).toBe("fieldset-root");
  expect(radio("Free").dataset.part).toBe("radio-group-item");
  expect(described(radio("Paid"))).toEqual(["Paid help"]);
  expect(checked()).toEqual(["false", "false"]);
  expect(document.querySelector('[data-part="radio-group-indicator"]')).toBeNull();

  await press(screen.getByText("Paid"));
  expect(checked()).toEqual(["false", "true"]);
  expect(seen).toEqual(["Paid"]);
  expect(radio("Paid").querySelector('[data-part="radio-group-indicator"]')).not.toBeNull();
});

test("the indicator slot and the children are placed, and props pass on", () => {
  render(
    <RadioGroup.Root aria-label="Seat" defaultValue={2} className="mine">
      <RadioGroup.Item value={1} aria-label="One" />
      <RadioGroup.Item value={2} aria-label="Two" indicator={<svg />} data-extra="yes">
        <b>2</b>
      </RadioGroup.Item>
    </RadioGroup.Root>,
  );
  const group = screen.getByRole("radiogroup", { name: "Seat" });
  expect(group.dataset.part).toBe("radio-group-root");
  expect(group.className).toBe("mine");
  const indicator = radio("Two").querySelector('[data-part="radio-group-indicator"]');
  expect(indicator?.getAttribute("aria-hidden")).toBe("true");
  expect(indicator?.querySelector("svg")).not.toBeNull();
  expect(radio("Two").querySelector("b")?.textContent).toBe("2");
  expect(radio("Two").dataset.extra).toBe("yes");
});

test("a required group says what is missing, then is sent by its name", async () => {
  let sent: unknown;
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Plans required />
      <button type="submit">Send</button>
    </Form>,
  );
  await press(screen.getByRole("button", { name: "Send" }));
  expect(screen.getByRole("radiogroup").getAttribute("aria-required")).toBe("true");
  expect(screen.getByText("Pick a plan.")).toBeTruthy();
  expect(radio("Free").hasAttribute("data-invalid")).toBe(true);
  expect(sent).toBeUndefined();

  await press(screen.getByText("Free"));
  await press(screen.getByRole("button", { name: "Send" }));
  expect(screen.queryByText("Pick a plan.")).toBeNull();
  expect(sent).toEqual({ plan: "Free" });
});

test("a disabled Fieldset around its Field disables the group", async () => {
  render(
    <Fieldset.Root disabled>
      <Fieldset.Legend>Account</Fieldset.Legend>
      <Plans />
    </Fieldset.Root>,
  );
  expect(screen.getByRole("radiogroup").getAttribute("aria-disabled")).toBe("true");
  for (const each of screen.getAllByRole("radio")) expect(each.getAttribute("aria-disabled")).toBe("true");
  await press(screen.getByText("Paid"));
  expect(checked()).toEqual(["false", "false"]);
});

test("disabled and read only keep the choice", async () => {
  const { rerender } = render(<Plans disabled defaultValue="Free" />);
  await press(screen.getByText("Paid"));
  expect(checked()).toEqual(["true", "false"]);
  rerender(<Plans readOnly defaultValue="Free" />);
  await press(screen.getByText("Paid"));
  expect(checked()).toEqual(["true", "false"]);
  expect(screen.getByRole("radiogroup").getAttribute("aria-readonly")).toBe("true");
});
