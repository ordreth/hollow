import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Button } from "../button";
import { DropdownMenu } from "../dropdown-menu";
import { NumberField } from "../number-field";
import { Toggle } from "../toggle";
import { ToggleGroup } from "../toggle-group";
import { Tooltip } from "../tooltip";
import { Toolbar } from ".";

afterEach(cleanup);

const named = (name: string, role = "button") => screen.getByRole(role, { name });
const press = async (key: string) => {
  await act(async () => {
    fireEvent.keyDown(document.activeElement as Element, { key });
  });
};
const focus = async (element: HTMLElement) => {
  await act(async () => element.focus());
};
const stops = () =>
  [...screen.getByRole("toolbar").querySelectorAll<HTMLElement>("button, input, a")]
    .filter((element) => element.tabIndex === 0)
    .map((element) => element.getAttribute("aria-label") ?? element.textContent);

test("the core alone is one Tab stop that the arrows move in, and every part is named", async () => {
  render(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Group aria-label="Edit">
        <Toolbar.Button>Cut</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Link href="#help">Help</Toolbar.Link>
      <Toolbar.Input aria-label="Find" />
    </Toolbar.Root>,
  );
  const bar = named("Tools", "toolbar");
  expect(bar.getAttribute("data-part")).toBe("toolbar-root");
  expect(bar.getAttribute("aria-orientation")).toBe("horizontal");
  for (const [element, part] of [
    [bar, "root"],
    [named("Edit", "group"), "group"],
    [named("Cut"), "button"],
    [screen.getByRole("separator"), "separator"],
    [named("Help", "link"), "link"],
    [named("Find", "textbox"), "input"],
  ] as const) {
    expect(element.getAttribute("data-part")).toBe(`toolbar-${part}`);
    expect(element.hasAttribute(part === "root" ? "data-toolbar" : `data-toolbar-${part}`)).toBe(true);
  }
  expect(screen.getByRole("separator").getAttribute("data-orientation")).toBe("vertical");
  expect(stops()).toEqual(["Cut"]);
  await focus(named("Cut"));
  await press("ArrowRight");
  expect(document.activeElement).toBe(named("Help", "link"));
  expect(stops()).toEqual(["Help"]);
  await press("ArrowLeft");
  await press("ArrowLeft");
  expect(document.activeElement).toBe(named("Find", "textbox"));
});

test("a disabled button can still be arrowed to and does nothing, unless it says otherwise", async () => {
  const pressed = vi.fn();
  render(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Button>One</Toolbar.Button>
      <Toolbar.Button disabled onClick={pressed}>
        Two
      </Toolbar.Button>
      <Toolbar.Button disabled focusableWhenDisabled={false}>
        Three
      </Toolbar.Button>
      <Toolbar.Button disabled render={<Button />} onClick={pressed}>
        Four
      </Toolbar.Button>
    </Toolbar.Root>,
  );
  await focus(named("One"));
  await press("ArrowRight");
  expect(document.activeElement).toBe(named("Two"));
  expect(named("Two").getAttribute("aria-disabled")).toBe("true");
  await act(async () => fireEvent.click(named("Two")));
  await press("ArrowRight");
  // a Button of ours in a disabled place stays reachable as well
  expect(document.activeElement).toBe(named("Four"));
  expect(named("Four").getAttribute("aria-disabled")).toBe("true");
  await act(async () => fireEvent.click(named("Four")));
  expect(pressed).not.toHaveBeenCalled();
});

test("our Button, Toggle and ToggleGroup join the bar and keep what their looks hang on", async () => {
  const change = vi.fn();
  render(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Button render={<Button />}>Save</Toolbar.Button>
      <Toolbar.Button render={<Toggle />}>Pin</Toolbar.Button>
      <ToggleGroup.Root aria-label="Style" onValueChange={change}>
        <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      </ToggleGroup.Root>
    </Toolbar.Root>,
  );
  expect(named("Save").hasAttribute("data-button")).toBe(true);
  expect(named("Pin").hasAttribute("data-toggle")).toBe(true);
  for (const name of ["Save", "Pin"]) expect(named(name).hasAttribute("data-toolbar-button")).toBe(true);
  expect(stops()).toEqual(["Save"]);
  await focus(named("Save"));
  await press("ArrowRight");
  await act(async () => fireEvent.click(named("Pin")));
  expect(named("Pin").getAttribute("aria-pressed")).toBe("true");
  await press("ArrowRight");
  expect(document.activeElement).toBe(named("Bold"));
  await act(async () => fireEvent.click(named("Bold")));
  expect(change).toHaveBeenLastCalledWith(["bold"], expect.anything());
});

test("a menu's and a tooltip's triggers are buttons of the bar", async () => {
  render(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Button>First</Toolbar.Button>
      <DropdownMenu.Root>
        <Toolbar.Button render={<DropdownMenu.Trigger />}>Insert</Toolbar.Button>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Picture</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Tooltip.Root>
        <Tooltip.Trigger render={<Toolbar.Button />}>Undo</Tooltip.Trigger>
        <Tooltip.Content>Undo</Tooltip.Content>
      </Tooltip.Root>
    </Toolbar.Root>,
  );
  for (const name of ["Insert", "Undo"]) expect(named(name).hasAttribute("data-toolbar-button")).toBe(true);
  await focus(named("First"));
  await press("ArrowRight");
  expect(document.activeElement).toBe(named("Insert"));
  await act(async () => fireEvent.click(named("Insert")));
  expect(screen.getByRole("menu", { name: "Insert" })).toBeTruthy();
});

test("a number field's input is the bar's text field, and keeps its own part", async () => {
  render(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Button>First</Toolbar.Button>
      <NumberField.Root defaultValue={3}>
        <NumberField.Group>
          <NumberField.Decrement />
          <NumberField.Input aria-label="Size" render={<Toolbar.Input />} />
          <NumberField.Increment />
        </NumberField.Group>
      </NumberField.Root>
    </Toolbar.Root>,
  );
  const input = named("Size", "textbox");
  expect(input.getAttribute("data-part")).toBe("number-field-input");
  expect(input.hasAttribute("data-toolbar-input")).toBe(true);
  await focus(named("First"));
  await press("ArrowRight");
  expect(document.activeElement).toBe(input);
  // its buttons are not stops: the up and down arrows in the input step the number
  expect(named("Increase").tabIndex).toBe(-1);
  await press("ArrowUp");
  expect((input as HTMLInputElement).value).toBe("4");
});
