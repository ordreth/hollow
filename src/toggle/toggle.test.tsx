import { act, cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Toggle } from ".";

afterEach(cleanup);

const control = (name: string) => screen.getByRole("button", { name });
const pressed = (name: string) => control(name).getAttribute("aria-pressed");
const press = async (element: HTMLElement) => {
  await act(async () => {
    // click(), not fireEvent: it does nothing on a disabled button, as in a browser
    element.click();
  });
};

test("the core alone names its part, stays pressed and lets the app have the ref", async () => {
  const seen: boolean[] = [];
  const ref = createRef<HTMLButtonElement>();
  render(
    <Toggle ref={ref} onPressedChange={(next) => seen.push(next)}>
      Bold
    </Toggle>,
  );
  const bold = control("Bold");
  expect(ref.current).toBe(bold);
  expect(bold.dataset.part).toBe("toggle-root");
  expect(bold.hasAttribute("data-toggle")).toBe(true);
  expect(pressed("Bold")).toBe("false");

  await press(bold);
  expect(pressed("Bold")).toBe("true");
  expect(bold.hasAttribute("data-pressed")).toBe(true);
  await press(bold);
  expect(pressed("Bold")).toBe("false");
  expect(seen).toEqual([true, false]);
});

test("a controlled one waits to be told, and a change can be called off", async () => {
  const seen: boolean[] = [];
  render(
    <>
      <Toggle pressed={false} onPressedChange={(next) => seen.push(next)}>
        Held
      </Toggle>
      <Toggle defaultPressed onPressedChange={(_, details) => details.cancel()}>
        Stuck
      </Toggle>
    </>,
  );
  await press(control("Held"));
  expect(seen).toEqual([true]);
  expect(pressed("Held")).toBe("false");
  await press(control("Stuck"));
  expect(pressed("Stuck")).toBe("true");
});

test("it sends no form, and a disabled one does not turn", async () => {
  let sent = 0;
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        sent += 1;
      }}
    >
      <Toggle>Pin</Toggle>
      <Toggle disabled>Shut</Toggle>
      <fieldset disabled>
        <Toggle>Shut in</Toggle>
      </fieldset>
    </form>,
  );
  expect(control("Pin").getAttribute("type")).toBe("button");
  await press(control("Pin"));
  expect(sent).toBe(0);
  for (const name of ["Shut", "Shut in"]) {
    await press(control(name));
    expect(pressed(name)).toBe("false");
  }
  expect((control("Shut") as HTMLButtonElement).disabled).toBe(true);
});
