import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Menubar } from ".";

afterEach(cleanup);

const word = (name: string) => screen.getByRole("menuitem", { name });
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const key = async (name: string) => {
  await act(async () => {
    fireEvent.keyDown(document.activeElement as Element, { key: name });
  });
};

test("the core alone is a bar with one Tab stop, and an item acts and closes its menu", async () => {
  const save = vi.fn();
  render(
    <Menubar.Root aria-label="App">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item leading={<b>x</b>} onClick={save}>
            Save
          </Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Undo</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>,
  );
  const bar = screen.getByRole("menubar", { name: "App" });
  expect(bar.getAttribute("data-part")).toBe("menubar-root");
  expect(word("File").getAttribute("data-part")).toBe("menubar-trigger");
  expect(screen.queryByRole("menu")).toBeNull();
  expect([word("File").tabIndex, word("Edit").tabIndex]).toEqual([0, -1]);
  await act(async () => word("File").focus());
  await key("ArrowRight");
  expect(document.activeElement).toBe(word("Edit"));
  expect([word("File").tabIndex, word("Edit").tabIndex]).toEqual([-1, 0]);

  await press(word("File"));
  expect(screen.getByRole("menu", { name: "File" }).getAttribute("data-part")).toBe("menubar-popup");
  expect(bar.hasAttribute("data-has-submenu-open")).toBe(true);
  // the slot is decorative: it is not part of the name
  await press(screen.getByRole("menuitem", { name: "Save" }));
  expect(save).toHaveBeenCalledOnce();
  expect(screen.queryByRole("menu")).toBeNull();
});

test("a disabled bar opens nothing", async () => {
  render(
    <Menubar.Root disabled aria-label="App">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Save</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>,
  );
  await press(word("File"));
  expect(word("File").hasAttribute("data-disabled")).toBe(true);
  expect(screen.queryByRole("menu")).toBeNull();
});

test("every part is named after the component, in a menu and in a submenu", async () => {
  const onValue = vi.fn();
  render(
    <Menubar.Root>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Group>
            <Menubar.GroupLabel>Help</Menubar.GroupLabel>
            <Menubar.LinkItem href="#docs" leading="?">
              Docs
            </Menubar.LinkItem>
          </Menubar.Group>
          <Menubar.Separator />
          <Menubar.CheckboxItem defaultChecked indicator="v">
            Ruler
          </Menubar.CheckboxItem>
          <Menubar.RadioGroup defaultValue="name" onValueChange={onValue}>
            <Menubar.RadioItem value="name">Name</Menubar.RadioItem>
            <Menubar.RadioItem value="date">Date</Menubar.RadioItem>
          </Menubar.RadioGroup>
          <Menubar.Submenu>
            <Menubar.SubmenuTrigger icon=">">Share</Menubar.SubmenuTrigger>
            <Menubar.Content>
              <Menubar.Item>By email</Menubar.Item>
            </Menubar.Content>
          </Menubar.Submenu>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>,
  );
  await press(word("View"));
  await press(screen.getByRole("menuitemradio", { name: "Date" }));
  expect(onValue.mock.calls[0]?.[0]).toBe("date");
  await press(screen.getByRole("menuitem", { name: "Share" }));
  expect(screen.getByRole("menuitem", { name: "By email" })).toBeTruthy();
  const parts = new Set([...document.querySelectorAll("[data-part]")].map((each) => each.getAttribute("data-part")));
  expect([...parts].sort()).toEqual(
    [
      "root",
      "trigger",
      "positioner",
      "popup",
      "group",
      "group-label",
      "link-item",
      "leading",
      "separator",
      "checkbox-item",
      "indicator",
      "radio-group",
      "radio-item",
      "submenu-trigger",
      "icon",
      "item",
    ]
      .map((part) => `menubar-${part}`)
      .sort(),
  );
});
