import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Field, Form } from "../field";
import { NumberField, type RootProps } from ".";
import { MinusIcon, PlusIcon, ScrubIcon } from "./icons";

afterEach(cleanup);

// every locale is named: the machine that runs this may write a comma or a point
function One(props: RootProps) {
  return (
    <NumberField.Root locale="en-US" {...props}>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input aria-label="Lamps" />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>
  );
}

const input = (name = "Lamps") => screen.getByRole<HTMLInputElement>("textbox", { name });
const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });
const press = async (target: Element, key: string, init: object = {}) => {
  await act(async () => {
    (target as HTMLElement).focus();
    fireEvent.keyDown(target, { key, ...init });
  });
};
const type = async (target: Element, value: string) => {
  await act(async () => {
    (target as HTMLElement).focus();
    fireEvent.change(target, { target: { value } });
  });
};
const click = async (target: Element) => {
  await act(async () => {
    fireEvent.click(target);
  });
};

test("the core alone names its parts and its buttons, and steps with the keys", async () => {
  const changed = vi.fn();
  render(<One defaultValue={40} step={2} largeStep={20} min={0} max={100} onValueChange={changed} />);
  for (const part of ["root", "group", "input", "decrement", "increment"])
    expect(document.querySelector(`[data-part="number-field-${part}"]`), part).not.toBeNull();
  // nothing is drawn by the core: the stylesheet puts a sign where there is none
  expect(button("Increase").childNodes).toHaveLength(0);
  expect(button("Increase").tabIndex).toBe(-1);
  expect(button("Increase").getAttribute("aria-controls")).toBe(input().id);

  const to = async (key: string, value: string, init?: object) => {
    await press(input(), key, init);
    expect(input().value, key).toBe(value);
  };
  await to("ArrowUp", "42");
  await to("ArrowDown", "40");
  await to("ArrowUp", "60", { shiftKey: true });
  await to("ArrowDown", "59.9", { altKey: true });
  await to("End", "100");
  await to("Home", "0");
  expect(changed).toHaveBeenLastCalledWith(0, expect.objectContaining({ reason: "keyboard" }));

  await click(button("Increase"));
  expect(input().value).toBe("2");
});

test("a button gives up at its end", async () => {
  render(<One defaultValue={2} min={1} max={3} />);
  await click(button("Increase"));
  expect(input().value).toBe("3");
  expect(button("Increase").hasAttribute("data-disabled")).toBe(true);
  expect(button("Decrease").hasAttribute("data-disabled")).toBe(false);
  // typing past an end is brought back once the input is left
  await type(input(), "90");
  await act(async () => input().blur());
  expect(input().value).toBe("3");
});

test("the names of the buttons and the signs in them can be yours", () => {
  render(
    <NumberField.Root defaultValue={1}>
      <NumberField.ScrubArea direction="vertical">
        <label htmlFor="pressure">Pressure</label>
        <NumberField.ScrubAreaCursor icon={<ScrubIcon />} />
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement aria-label="Lower" icon={<MinusIcon />} />
        <NumberField.Input />
        <NumberField.Increment aria-label="Raise" icon={<PlusIcon />} />
      </NumberField.Group>
    </NumberField.Root>,
  );
  for (const name of ["Lower", "Raise"]) {
    const sign = button(name).querySelector('[data-part="number-field-icon"]');
    expect(sign?.getAttribute("aria-hidden")).toBe("true");
    expect(sign?.querySelector("svg")).not.toBeNull();
  }
  expect(document.querySelector('[data-part="number-field-scrub-area"]')?.getAttribute("data-direction")).toBe(
    "vertical",
  );
  // there only while it is scrubbed
  expect(document.querySelector('[data-part="number-field-scrub-area-cursor"]')).toBeNull();
});

test("the locale writes and reads it: a comma before the cents, and the number stays a number", async () => {
  const changed = vi.fn();
  render(
    <One
      locale="pt-BR"
      format={{ style: "currency", currency: "BRL" }}
      defaultValue={1234.5}
      step="any"
      onValueChange={changed}
    />,
  );
  // the space after R$ does not break
  expect(input().value).toMatch(/^R\$\s1\.234,50$/);
  await type(input(), "99,9");
  expect(changed).toHaveBeenLastCalledWith(99.9, expect.anything());
  await act(async () => input().blur());
  expect(input().value).toMatch(/^R\$\s99,90$/);
});

test("a Field names it, a Form checks it and gets a number", async () => {
  const sent = vi.fn();
  render(
    <Form onFormSubmit={sent}>
      <Field.Root name="price">
        <Field.Label>Price</Field.Label>
        <NumberField.Root locale="de-DE" min={0} max={2000} step="any" required allowOutOfRange>
          <NumberField.Input />
        </NumberField.Root>
        <Field.Error match="valueMissing">Say a price.</Field.Error>
        <Field.Error match="rangeOverflow">Too dear.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const price = input("Price");
  await click(button("Send"));
  expect(screen.getByText("Say a price.")).toBeTruthy();
  expect(price.getAttribute("aria-invalid")).toBe("true");
  expect(document.activeElement).toBe(price);
  await type(price, "2.500");
  await click(button("Send"));
  expect(screen.getByText("Too dear.")).toBeTruthy();
  expect(sent).not.toHaveBeenCalled();
  await type(price, "1.250,75");
  await click(button("Send"));
  expect(sent).toHaveBeenCalledWith({ price: 1250.75 }, expect.anything());
});

test("a plain form sends the number by name, not the text on screen", () => {
  render(
    <form aria-label="Order">
      <One name="lamps" defaultValue={1234.5} locale="pt-BR" />
    </form>,
  );
  expect(new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("lamps")).toEqual(["1234.5"]);
});

test("disabled and read only do not change", async () => {
  const changed = vi.fn();
  const { rerender } = render(<One defaultValue={5} disabled onValueChange={changed} />);
  expect(input().disabled).toBe(true);
  await click(button("Increase"));
  rerender(<One defaultValue={5} readOnly onValueChange={changed} />);
  expect(input().readOnly).toBe(true);
  await press(input(), "ArrowUp");
  await click(button("Increase"));
  expect(changed).not.toHaveBeenCalled();
  expect(input().value).toBe("5");
});
