import { DirectionProvider } from "@base-ui/react/direction-provider";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { Slider } from ".";

afterEach(cleanup);

const bar = (...thumbs: ReactNode[]) => (
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      {thumbs.length ? thumbs : <Slider.Thumb />}
    </Slider.Track>
  </Slider.Control>
);
const range = bar(
  <Slider.Thumb key="from" index={0} aria-label="From" />,
  <Slider.Thumb key="to" index={1} aria-label="To" />,
);

const slider = (name: string) => screen.getByRole<HTMLInputElement>("slider", { name });
const press = async (target: Element, key: string, init: object = {}) => {
  await act(async () => {
    (target as HTMLElement).focus();
    fireEvent.keyDown(target, { key, ...init });
  });
};
const send = async () => {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
  });
};

test("the core alone names its parts and its thumb, and moves with the keys", async () => {
  const changed = vi.fn();
  const committed = vi.fn();
  render(
    <Slider.Root defaultValue={40} step={2} largeStep={20} onValueChange={changed} onValueCommitted={committed}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      {bar()}
    </Slider.Root>,
  );
  const thumb = slider("Volume");
  for (const part of ["root", "label", "value", "control", "track", "indicator", "thumb"])
    expect(document.querySelector(`[data-part="slider-${part}"]`), part).not.toBeNull();
  expect(screen.getByRole("group", { name: "Volume" })).toBeTruthy();

  const to = async (key: string, value: string, init?: object) => {
    await press(thumb, key, init);
    expect(thumb.value, key).toBe(value);
  };
  await to("ArrowRight", "42");
  await to("ArrowUp", "44");
  await to("ArrowLeft", "42");
  await to("ArrowDown", "40");
  await to("PageUp", "60");
  await to("PageDown", "40");
  await to("ArrowRight", "60", { shiftKey: true });
  await to("End", "100");
  await to("Home", "0");
  expect(document.querySelector('[data-part="slider-value"]')?.textContent).toBe("0");
  expect(changed).toHaveBeenLastCalledWith(0, expect.objectContaining({ reason: "keyboard" }));
  expect(committed).toHaveBeenLastCalledWith(0, expect.anything());
});

test("a range keeps its thumbs apart, and right to left the arrows turn", async () => {
  render(
    <DirectionProvider direction="rtl">
      <Slider.Root defaultValue={[20, 60]} minStepsBetweenValues={5}>
        <Slider.Label>Price</Slider.Label>
        {range}
      </Slider.Root>
    </DirectionProvider>,
  );
  expect(screen.getByRole("group", { name: "Price" })).toBeTruthy();
  await press(slider("From"), "ArrowLeft");
  expect(slider("From").value).toBe("21");
  await press(slider("From"), "ArrowRight");
  expect(slider("From").value).toBe("20");
  await press(slider("From"), "End");
  expect(slider("From").value).toBe("55");
  await press(slider("To"), "Home");
  expect(slider("To").value).toBe("60");
});

test("in a Field it is named, described, checked and sent by name", async () => {
  const sent = vi.fn();
  render(
    <Form onFormSubmit={sent}>
      <Field.Root name="hours" validate={(value) => (Number(value) > 8 ? "Too long." : null)}>
        <Field.Label>Hours</Field.Label>
        <Slider.Root defaultValue={9} max={12}>
          {bar()}
        </Slider.Root>
        <Field.Description>Lamps last eight.</Field.Description>
        <Field.Error />
      </Field.Root>
      <Field.Root name="price">
        <Slider.Root defaultValue={[10, 20]}>
          <Slider.Label>Price</Slider.Label>
          {range}
        </Slider.Root>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const hours = slider("Hours");
  expect(hours.name).toBe("hours");
  await send();
  expect(sent).not.toHaveBeenCalled();
  expect(hours.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByText("Too long.")).toBeTruthy();
  const described = (hours.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent);
  expect(described.sort()).toEqual(["Lamps last eight.", "Too long."]);
  expect(document.activeElement).toBe(hours);

  await press(hours, "ArrowLeft");
  await send();
  expect(screen.queryByText("Too long.")).toBeNull();
  expect(sent).toHaveBeenCalledWith({ hours: 8, price: [10, 20] }, expect.anything());
  const data = new FormData(document.querySelector("form") as HTMLFormElement);
  expect(data.getAll("price")).toEqual(["10", "20"]);
});

test("a disabled Fieldset disables the Field inside, and the slider with it", () => {
  render(
    <Fieldset.Root disabled>
      <Field.Root>
        <Field.Label>Hours</Field.Label>
        <Slider.Root defaultValue={3}>{bar()}</Slider.Root>
      </Field.Root>
    </Fieldset.Root>,
  );
  expect(slider("Hours").disabled).toBe(true);
  expect(document.querySelector('[data-part="slider-root"]')?.hasAttribute("data-disabled")).toBe(true);
});
