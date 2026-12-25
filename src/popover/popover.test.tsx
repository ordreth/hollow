import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Popover } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="popover-${name}"]`);

test("the core alone opens a dialog that its title names and its description describes", async () => {
  render(
    <Popover.Root>
      <Popover.Trigger>Filters</Popover.Trigger>
      <Popover.Content>
        <Popover.Arrow />
        <Popover.Title>Filter the list</Popover.Title>
        <Popover.Description>Applied as you choose.</Popover.Description>
        <Popover.Close>Done</Popover.Close>
      </Popover.Content>
    </Popover.Root>,
  );
  const trigger = screen.getByRole("button", { name: "Filters" });
  expect(trigger.getAttribute("type")).toBe("button");
  expect(screen.queryByRole("dialog")).toBeNull();
  await act(async () => fireEvent.click(trigger));
  const popup = screen.getByRole("dialog", { name: "Filter the list" });
  expect(document.getElementById(popup.getAttribute("aria-describedby") ?? "")?.textContent).toBe(
    "Applied as you choose.",
  );
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  for (const name of ["trigger", "portal", "positioner", "popup", "arrow", "title", "description", "close"])
    expect(part(name), name).not.toBeNull();
  expect(part("backdrop")).toBeNull();
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Done" })));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("Escape closes it", async () => {
  render(
    <Popover.Root defaultOpen>
      <Popover.Content aria-label="Filters">
        <input aria-label="Name" />
      </Popover.Content>
    </Popover.Root>,
  );
  await act(async () => {
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Name" }), { key: "Escape" });
  });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("a Close that is only its icon says so, and the icon is hidden from the name", () => {
  render(
    <Popover.Root defaultOpen>
      <Popover.Content aria-label="Filters">
        <Popover.Close aria-label="Close" icon="x" />
        <Popover.Close icon="x">Cancel</Popover.Close>
      </Popover.Content>
    </Popover.Root>,
  );
  expect(screen.getByRole("button", { name: "Close" }).hasAttribute("data-icon-only")).toBe(true);
  expect(screen.getByRole("button", { name: "Cancel" }).hasAttribute("data-icon-only")).toBe(false);
});

test("a part passes its props on, and Content its portal, backdrop and popup props", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Popover.Root defaultOpen>
      <Popover.Trigger className="mine" render={<a href="#more">More</a>} nativeButton={false} />
      <Popover.Content container={container} className="words" backdrop={{ className: "dim" }} aria-label="More" />
    </Popover.Root>,
  );
  expect(screen.getByText("More").getAttribute("data-part")).toBe("popover-trigger");
  expect(screen.getByText("More").className).toContain("mine");
  expect(container.querySelector('[data-part="popover-popup"]')?.className).toContain("words");
  expect(container.querySelector('[data-part="popover-backdrop"]')?.className).toContain("dim");
});

test("keepMounted keeps what is in it while it is closed", () => {
  render(
    <Popover.Root>
      <Popover.Content aria-label="Filters" keepMounted>
        <input aria-label="Name" />
      </Popover.Content>
    </Popover.Root>,
  );
  expect(part("positioner")?.hasAttribute("hidden")).toBe(true);
  expect(part("popup")?.querySelector("input")).not.toBeNull();
});

test("one popover serves several triggers through a handle", async () => {
  const handle = Popover.createHandle<string>();
  render(
    <>
      <Popover.Trigger handle={handle} payload="Ada">
        First
      </Popover.Trigger>
      <Popover.Trigger handle={handle} payload="Grace">
        Second
      </Popover.Trigger>
      <Popover.Root handle={handle}>
        {({ payload }) => (
          <Popover.Content>
            <Popover.Viewport>
              <Popover.Title>{payload}</Popover.Title>
            </Popover.Viewport>
          </Popover.Content>
        )}
      </Popover.Root>
    </>,
  );
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Second" })));
  expect(screen.getByRole("dialog", { name: "Grace" })).toBeDefined();
  expect(part("viewport")).not.toBeNull();
});
