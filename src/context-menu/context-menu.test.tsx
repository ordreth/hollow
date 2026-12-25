import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ContextMenu } from ".";

afterEach(cleanup);

/** Returns whether the browser's own menu would still show. */
const ask = async (element: HTMLElement) => {
  let native = true;
  await act(async () => {
    native = fireEvent.contextMenu(element);
  });
  return native;
};
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};

test("the core alone is an area that takes the focus and has a menu, and an item acts and closes it", async () => {
  const rename = vi.fn();
  render(
    <ContextMenu.Root>
      <ContextMenu.Trigger>File</ContextMenu.Trigger>
      <ContextMenu.Content aria-label="File actions">
        <ContextMenu.Item leading={<b>x</b>} onClick={rename}>
          Rename
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>,
  );
  const area = screen.getByText("File");
  expect(area.getAttribute("data-part")).toBe("context-menu-trigger");
  expect(area.tabIndex).toBe(0);
  expect(screen.queryByRole("menu")).toBeNull();
  expect(await ask(area)).toBe(false);
  expect(screen.getByRole("menu", { name: "File actions" }).getAttribute("data-part")).toBe("context-menu-popup");
  expect(area.hasAttribute("data-popup-open")).toBe(true);
  // the slot is decorative: it is not part of the name
  await press(screen.getByRole("menuitem", { name: "Rename" }));
  expect(rename).toHaveBeenCalledOnce();
  expect(screen.queryByRole("menu")).toBeNull();
});

test("the area passes its props on, and can be something else that is not a Tab stop", () => {
  render(
    <ContextMenu.Root>
      <ContextMenu.Trigger render={<ul />} tabIndex={-1} className="mine" aria-label="Files">
        <li>One</li>
      </ContextMenu.Trigger>
    </ContextMenu.Root>,
  );
  const area = screen.getByRole("list", { name: "Files" });
  expect(area.tabIndex).toBe(-1);
  expect(area.className).toBe("mine");
});

test("a disabled menu leaves the browser's own", async () => {
  render(
    <ContextMenu.Root disabled>
      <ContextMenu.Trigger>File</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Rename</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>,
  );
  expect(await ask(screen.getByText("File"))).toBe(true);
  expect(screen.queryByRole("menu")).toBeNull();
});

test("every part is named after the component, in the menu and in a submenu", async () => {
  const onValue = vi.fn();
  render(
    <ContextMenu.Root>
      <ContextMenu.Trigger>Area</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>Help</ContextMenu.GroupLabel>
          <ContextMenu.LinkItem href="#docs" leading="?">
            Docs
          </ContextMenu.LinkItem>
        </ContextMenu.Group>
        <ContextMenu.Separator />
        <ContextMenu.CheckboxItem defaultChecked indicator="v">
          Ruler
        </ContextMenu.CheckboxItem>
        <ContextMenu.RadioGroup defaultValue="name" onValueChange={onValue}>
          <ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="date">Date</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger icon=">">Share</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content>
            <ContextMenu.Item>By email</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </ContextMenu.Content>
    </ContextMenu.Root>,
  );
  await ask(screen.getByText("Area"));
  await press(screen.getByRole("menuitemradio", { name: "Date" }));
  expect(onValue.mock.calls[0]?.[0]).toBe("date");
  await press(screen.getByRole("menuitem", { name: "Share" }));
  expect(screen.getByRole("menuitem", { name: "By email" })).toBeTruthy();
  const parts = new Set([...document.querySelectorAll("[data-part]")].map((each) => each.getAttribute("data-part")));
  expect([...parts].sort()).toEqual(
    [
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
      .map((part) => `context-menu-${part}`)
      .sort(),
  );
});
