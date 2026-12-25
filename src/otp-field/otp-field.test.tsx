import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { Field, Form } from "../field";
import { type InputProps, OTPField, type RootProps } from ".";

afterEach(cleanup);

function Boxes({ length = 4, ...props }: Partial<RootProps>) {
  return (
    <OTPField.Root length={length} {...props}>
      <OTPField.Input />
      {Array.from({ length: length - 1 }, (_, index) => index + 2).map((place) => (
        <OTPField.Input key={place} aria-label={`Character ${place} of ${length}`} />
      ))}
    </OTPField.Root>
  );
}

const One = (props: Partial<RootProps>) => (
  <>
    <label htmlFor="code">Code</label>
    <Boxes id="code" {...props} />
  </>
);

const box = (place: number, name = "Code") =>
  screen.getByRole<HTMLInputElement>("textbox", { name: place === 1 ? name : `Character ${place} of 4` });
const boxes = () => [...document.querySelectorAll<HTMLInputElement>('[data-part="otp-field-input"]')];
const written = () =>
  boxes()
    .map((input) => input.value || "_")
    .join("");
const focus = async (target: HTMLElement) => act(async () => target.focus());
const type = async (target: HTMLElement, value: string) => {
  await focus(target);
  await act(async () => {
    fireEvent.change(target, { target: { value } });
  });
};
const press = async (key: string, init: object = {}) =>
  act(async () => {
    fireEvent.keyDown(document.activeElement as HTMLElement, { key, ...init });
  });
const paste = async (target: HTMLElement, text: string) => {
  await focus(target);
  await act(async () => {
    fireEvent.paste(target, { clipboardData: { getData: () => text } });
  });
};
const click = async (target: Element) =>
  act(async () => {
    fireEvent.click(target);
  });

test("the core alone names its parts and every box, with one Tab stop", () => {
  render(
    <>
      <label htmlFor="code">Code</label>
      <OTPField.Root id="code" length={4}>
        <OTPField.Input />
        <OTPField.Input aria-label="Character 2 of 4" />
        <OTPField.Separator />
        <OTPField.Input aria-label="Character 3 of 4" />
        <OTPField.Input aria-label="Character 4 of 4" />
      </OTPField.Root>
    </>,
  );
  expect(document.querySelector('[data-part="otp-field-root"]')?.getAttribute("role")).toBe("group");
  expect(document.querySelector('[data-part="otp-field-separator"]')?.getAttribute("role")).toBe("separator");
  expect([box(1), box(2), box(3), box(4)]).toEqual(boxes());
  // a code sent in a message is filled in at the first box
  expect(boxes().map((input) => input.autocomplete)).toEqual(["one-time-code", "off", "off", "off"]);
  expect(boxes().map((input) => input.tabIndex)).toEqual([0, -1, -1, -1]);
  expect(box(1).inputMode).toBe("numeric");
  expect(box(1).hasAttribute("aria-invalid")).toBe(false);
});

test("typing moves on, the keys erase, and what does not belong is refused", async () => {
  const changed = vi.fn();
  const refused = vi.fn();
  const complete = vi.fn();
  render(<One onValueChange={changed} onValueInvalid={refused} onValueComplete={complete} />);
  await type(box(1), "7");
  expect(document.activeElement).toBe(box(2));
  await type(box(2), "a");
  expect(refused).toHaveBeenCalledWith("a", expect.anything());
  expect(written()).toBe("7___");
  for (const [place, digit] of [
    [2, "3"],
    [3, "9"],
    [4, "1"],
  ] as const)
    await type(box(place), digit);
  expect(written()).toBe("7391");
  expect(complete).toHaveBeenCalledExactlyOnceWith("7391", expect.anything());

  await press("Backspace");
  expect(written()).toBe("739_");
  await press("Home");
  await press("Delete");
  expect(written()).toBe("39__");
  await press("End");
  expect(document.activeElement).toBe(box(3));
  await press("Backspace", { ctrlKey: true });
  expect(written()).toBe("____");
  expect(changed).toHaveBeenLastCalledWith("", expect.objectContaining({ reason: "keyboard" }));
});

test("a pasted code is spread over the boxes, with its spaces and dashes left out", async () => {
  const complete = vi.fn();
  render(<One onValueComplete={complete} />);
  await paste(box(1), " 73-9 1 55");
  expect(written()).toBe("7391");
  expect(document.activeElement).toBe(box(4));
  expect(complete).toHaveBeenCalledTimes(1);
  // from the box it is pasted in
  await paste(box(3), "0");
  expect(written()).toBe("7301");
});

test("autofill puts the whole code in the first box, and it is spread", async () => {
  render(<One />);
  await type(box(1), "246810");
  expect(written()).toBe("2468");
});

test("validationType and normalizeValue say what a box takes and how", async () => {
  render(<One validationType="alphanumeric" normalizeValue={(value) => value.toUpperCase()} />);
  await paste(box(1), "ab-9z");
  expect(written()).toBe("AB9Z");
  expect(box(1).inputMode).toBe("text");
});

test("a Field names it, a Form checks it, says so on every box and gets one string", async () => {
  const sent = vi.fn();
  render(
    <Form onFormSubmit={sent}>
      <Field.Root name="code" validate={(value) => (value === "0000" ? "Run out." : null)}>
        <Field.Label>Code</Field.Label>
        <Boxes required />
        <Field.Error match="valueMissing">Say the code.</Field.Error>
        <Field.Error match="customError" />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const send = () => click(screen.getByRole("button", { name: "Send" }));
  const invalid = () => boxes().map((input) => input.getAttribute("aria-invalid"));
  await send();
  expect(screen.getByText("Say the code.")).toBeTruthy();
  expect(document.activeElement).toBe(box(1));
  expect(invalid()).toEqual(["true", "true", "true", "true"]);
  // the message describes the group
  const described = document.querySelector('[data-part="otp-field-root"]')?.getAttribute("aria-describedby");
  expect(document.getElementById(described ?? "")?.textContent).toBe("Say the code.");

  await type(box(1), "0000");
  await send();
  expect(screen.getByText("Run out.")).toBeTruthy();
  expect(invalid()).toEqual(["true", "true", "true", "true"]);
  expect(sent).not.toHaveBeenCalled();

  await paste(box(1), "1234");
  await send();
  expect(sent).toHaveBeenCalledWith({ code: "1234" }, expect.anything());
  expect(invalid()).toEqual([null, null, null, null]);
});

test("a plain form gets the code by name, and autoSubmit sends it once complete", async () => {
  const submitted = vi.fn();
  render(
    <form
      aria-label="Door"
      onSubmit={(event) => {
        event.preventDefault();
        submitted(new FormData(event.currentTarget).getAll("door"));
      }}
    >
      <One name="door" autoSubmit />
    </form>,
  );
  await type(box(1), "12");
  expect(submitted).not.toHaveBeenCalled();
  await paste(box(1), "1234");
  expect(submitted).toHaveBeenCalledExactlyOnceWith(["1234"]);
});

test("a render of the app's own and a ref reach the box, and its word on aria-invalid wins", async () => {
  const ref = createRef<HTMLInputElement>();
  const own: InputProps["render"] = (props, state) => <input {...props} data-own={state.index} />;
  render(
    <Field.Root invalid>
      <Field.Label>Code</Field.Label>
      <OTPField.Root length={4} defaultValue="12">
        <OTPField.Input ref={ref} render={<input data-own="element" />} />
        <OTPField.Input aria-label="Character 2 of 4" render={own} />
        <OTPField.Input aria-label="Character 3 of 4" aria-invalid={false} />
        <OTPField.Input aria-label="Character 4 of 4" />
      </OTPField.Root>
    </Field.Root>,
  );
  expect(ref.current).toBe(box(1));
  expect(boxes().map((input) => input.getAttribute("data-own"))).toEqual(["element", "1", null, null]);
  expect(boxes().map((input) => input.getAttribute("aria-invalid"))).toEqual(["true", "true", "false", "true"]);
  // the element of the app's own still moves the focus along
  await type(box(1), "5");
  expect(document.activeElement).toBe(box(2));
  expect(written()).toBe("52__");
});

test("disabled and read only do not change", async () => {
  const changed = vi.fn();
  const { rerender } = render(<One defaultValue="12" disabled onValueChange={changed} />);
  expect(boxes().every((input) => input.disabled)).toBe(true);
  rerender(<One defaultValue="12" readOnly onValueChange={changed} />);
  expect(boxes().every((input) => input.readOnly)).toBe(true);
  await focus(box(2));
  await press("Backspace");
  await paste(box(1), "9999");
  expect(changed).not.toHaveBeenCalled();
  expect(written()).toBe("12__");
});
