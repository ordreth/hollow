import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { DropdownMenu } from ".";

afterEach(cleanup);

const open = async (name: string) => {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });
};
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};

test("the core alone is a named button with a menu, and an item acts and closes it", async () => {
  const rename = vi.fn();
  render(
    <DropdownMenu.Root>
      <DropdownMenu.Trigger icon={<svg />}>Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item leading={<b>x</b>} onClick={rename}>
          Rename
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  expect(screen.queryByRole("menu")).toBeNull();
  await open("Actions");
  expect(screen.getByRole("menu", { name: "Actions" }).getAttribute("data-part")).toBe("dropdown-menu-popup");
  // the slot is decorative: it is not part of the name
  await press(screen.getByRole("menuitem", { name: "Rename" }));
  expect(rename).toHaveBeenCalledOnce();
  expect(screen.queryByRole("menu")).toBeNull();
});

test("checkbox and radio items keep Base UI's meaning, show their indicator and leave the menu open", async () => {
  const onChecked = vi.fn();
  const onValue = vi.fn();
  render(
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>View</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem indicator={<b data-testid="tick" />} onCheckedChange={onChecked}>
          Ruler
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.RadioGroup defaultValue="name" onValueChange={onValue}>
          <DropdownMenu.GroupLabel>Sort by</DropdownMenu.GroupLabel>
          <DropdownMenu.RadioItem value="name">Name</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="date">Date</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  await open("View");
  const ruler = screen.getByRole("menuitemcheckbox", { name: "Ruler" });
  expect(screen.queryByTestId("tick")).toBeNull();
  await press(ruler);
  expect(onChecked.mock.calls[0]?.[0]).toBe(true);
  expect(ruler.getAttribute("aria-checked")).toBe("true");
  expect(screen.getByTestId("tick")).toBeTruthy();

  expect(screen.getByRole("group", { name: "Sort by" })).toBeTruthy();
  await press(screen.getByRole("menuitemradio", { name: "Date" }));
  expect(onValue.mock.calls[0]?.[0]).toBe("date");
  expect(screen.getByRole("menuitemradio", { name: "Date" }).getAttribute("aria-checked")).toBe("true");
  expect(screen.getByRole("menu")).toBeTruthy();
});

test("a part passes its props on: links, groups, separators, submenus and Content's portal", async () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <DropdownMenu.Root defaultOpen>
      <DropdownMenu.Trigger>More</DropdownMenu.Trigger>
      <DropdownMenu.Content container={container} className="mine">
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>Help</DropdownMenu.GroupLabel>
          <DropdownMenu.LinkItem href="#docs" target="_blank">
            Docs
          </DropdownMenu.LinkItem>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Submenu>
          <DropdownMenu.SubmenuTrigger icon={<svg />}>Share</DropdownMenu.SubmenuTrigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>By email</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Submenu>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  expect(container.querySelector('[data-part="dropdown-menu-popup"]')?.className).toContain("mine");
  const docs = screen.getByRole("menuitem", { name: "Docs" });
  expect(docs.tagName).toBe("A");
  expect(docs.getAttribute("target")).toBe("_blank");
  expect(screen.getByRole("group", { name: "Help" })).toBeTruthy();
  expect(screen.getByRole("separator").getAttribute("data-part")).toBe("dropdown-menu-separator");
  await press(screen.getByRole("menuitem", { name: "Share" }));
  expect(screen.getByRole("menuitem", { name: "By email" })).toBeTruthy();
});
