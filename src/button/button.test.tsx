import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { Dialog } from "../dialog";
import { DropdownMenu } from "../dropdown-menu";
import { Tooltip } from "../tooltip";
import { Button } from ".";

afterEach(cleanup);

const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });

test("the core alone is a button that does not submit, and passes every prop on", () => {
  const onClick = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  render(
    <Button ref={ref} onClick={onClick} className="mine" data-variant="primary" aria-describedby="why">
      Save
    </Button>,
  );
  const save = button("Save");
  expect(ref.current).toBe(save);
  expect(save.type).toBe("button");
  expect(save.getAttribute("data-part")).toBe("button-root");
  expect(save.hasAttribute("data-button")).toBe(true);
  expect(save.hasAttribute("data-icon-only")).toBe(false);
  expect(save.className).toBe("mine");
  expect(save.getAttribute("data-variant")).toBe("primary");
  expect(save.getAttribute("aria-describedby")).toBe("why");
  fireEvent.click(save);
  expect(onClick).toHaveBeenCalledOnce();
});

test("the signs are hidden from the name, and one with nothing but signs says so", () => {
  render(
    <>
      <Button leading="+" icon="→">
        Add
      </Button>
      <Button aria-label="Print" icon="p" />
      <Button aria-label="Search" leading="s" />
      <Button leading="h">{0}</Button>
    </>,
  );
  const add = button("Add");
  expect([...add.children].map((part) => part.getAttribute("data-part"))).toEqual(["button-leading", "button-icon"]);
  expect(add.textContent).toBe("+Add→");
  expect(add.hasAttribute("data-icon-only")).toBe(false);
  expect(button("Print").hasAttribute("data-icon-only")).toBe(true);
  expect(button("Search").hasAttribute("data-icon-only")).toBe(true);
  // a count of nothing is still a label
  expect(button("0").hasAttribute("data-icon-only")).toBe(false);
});

test("type says whether it sends the form, and a disabled one does neither that nor its own thing", () => {
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  const onClick = vi.fn();
  render(
    <form onSubmit={onSubmit}>
      <Button>Plain</Button>
      <Button type="submit">Send</Button>
      <Button type="submit" disabled onClick={onClick}>
        Gone
      </Button>
      <Button type="submit" disabled focusableWhenDisabled onClick={onClick} leading={<b>sign</b>}>
        Waiting
      </Button>
    </form>,
  );
  fireEvent.click(button("Plain"));
  expect(onSubmit).not.toHaveBeenCalled();
  fireEvent.click(button("Send"));
  expect(onSubmit).toHaveBeenCalledTimes(1);

  expect(button("Gone").disabled).toBe(true);
  expect(button("Gone").hasAttribute("data-disabled")).toBe(true);
  fireEvent.click(button("Gone"));

  const waiting = button("Waiting");
  expect(waiting.disabled).toBe(false);
  expect(waiting.getAttribute("aria-disabled")).toBe("true");
  expect(waiting.hasAttribute("data-disabled")).toBe(true);
  waiting.focus();
  expect(document.activeElement).toBe(waiting);
  fireEvent.click(waiting);
  // a press that lands on the sign inside it, too
  fireEvent.click(screen.getByText("sign"));
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).toHaveBeenCalledTimes(1);
});

test("render swaps the element, which still acts as a button", () => {
  const onClick = vi.fn();
  render(
    <Button render={<span />} nativeButton={false} onClick={onClick}>
      Span
    </Button>,
  );
  const span = button("Span");
  expect(span.tagName).toBe("SPAN");
  expect(span.getAttribute("data-part")).toBe("button-root");
  expect(span.tabIndex).toBe(0);
  fireEvent.keyDown(span, { key: "Enter" });
  fireEvent.keyDown(span, { key: " " });
  fireEvent.keyUp(span, { key: " " });
  expect(onClick).toHaveBeenCalledTimes(2);
});

test("as a dialog's trigger and Close it takes their parts and keeps its own mark", async () => {
  render(
    <Dialog.Root>
      <Dialog.Trigger render={<Button data-variant="primary" leading="+" />}>Rename</Dialog.Trigger>
      <Dialog.Content aria-label="Rename the file">
        <Dialog.Close render={<Button />}>Done</Dialog.Close>
        <Dialog.Close aria-label="Dismiss" icon="x" render={<Button />} />
        <Dialog.Close render={<Button aria-label="Cross" icon="x" />} />
      </Dialog.Content>
    </Dialog.Root>,
  );
  const trigger = button("Rename");
  expect(trigger.getAttribute("data-part")).toBe("dialog-trigger");
  expect(trigger.hasAttribute("data-button")).toBe(true);
  expect(trigger.getAttribute("data-variant")).toBe("primary");
  expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
  expect(trigger.querySelector('[data-part="button-leading"]')).not.toBeNull();
  fireEvent.click(trigger);
  expect(trigger.hasAttribute("data-popup-open")).toBe(true);
  expect(button("Done").getAttribute("data-part")).toBe("dialog-close");
  expect(button("Done").hasAttribute("data-icon-only")).toBe(false);
  // whether the sign was given to the Close or to the Button
  for (const name of ["Dismiss", "Cross"]) expect(button(name).hasAttribute("data-icon-only")).toBe(true);
  fireEvent.click(button("Done"));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("a disabled one opens nothing, whichever of the two was disabled", () => {
  render(
    <Dialog.Root>
      <Dialog.Trigger disabled render={<Button />}>
        Trigger off
      </Dialog.Trigger>
      <Dialog.Trigger render={<Button disabled />}>Button off</Dialog.Trigger>
      <Dialog.Trigger render={<Button disabled focusableWhenDisabled />}>Button waiting</Dialog.Trigger>
      <Dialog.Content aria-label="Never" />
    </Dialog.Root>,
  );
  for (const name of ["Trigger off", "Button off", "Button waiting"]) {
    expect(button(name).hasAttribute("data-disabled"), name).toBe(true);
    fireEvent.click(button(name));
  }
  expect(button("Trigger off").disabled).toBe(true);
  expect(button("Button off").disabled).toBe(true);
  expect(button("Button waiting").disabled).toBe(false);
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("as a menu's trigger it opens the menu, and an icon-only one is still marked", async () => {
  render(
    <DropdownMenu.Root>
      <DropdownMenu.Trigger aria-label="More" render={<Button icon="…" />} />
      <DropdownMenu.Content>
        <DropdownMenu.Item>Copy</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  const trigger = button("More");
  expect(trigger.getAttribute("data-part")).toBe("dropdown-menu-trigger");
  expect(trigger.hasAttribute("data-icon-only")).toBe(true);
  fireEvent.click(trigger);
  expect(await screen.findByRole("menu")).toBeDefined();
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
});

test("as a tooltip's trigger it keeps its name and marks", () => {
  render(
    <Tooltip.Root>
      <Tooltip.Trigger render={<Button aria-label="Copy the link" icon="c" data-size="small" />} />
      <Tooltip.Content>Copy the link</Tooltip.Content>
    </Tooltip.Root>,
  );
  const trigger = button("Copy the link");
  expect(trigger.getAttribute("data-part")).toBe("tooltip-trigger");
  expect(trigger.hasAttribute("data-icon-only")).toBe(true);
  expect(trigger.getAttribute("data-size")).toBe("small");
});
