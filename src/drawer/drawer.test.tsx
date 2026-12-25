import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Drawer } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="drawer-${name}"]`);

test("the core alone opens a drawer that its title names and its description describes", async () => {
  render(
    <Drawer.Root>
      <Drawer.Trigger>Filters</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Filter the list</Drawer.Title>
        <Drawer.Body>
          <Drawer.Description>Shown at once.</Drawer.Description>
        </Drawer.Body>
        <Drawer.Close>Done</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>,
  );
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Filters" }));
  const drawer = screen.getByRole("dialog", { name: "Filter the list" });
  expect(document.getElementById(drawer.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Shown at once.");
  for (const name of ["trigger", "backdrop", "viewport", "popup", "body", "title", "description", "close"])
    expect(part(name), name).not.toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("the popup says which way it is swiped away, which the surface places it by", () => {
  render(
    <Drawer.Root defaultOpen swipeDirection="right">
      <Drawer.Content aria-label="Settings" />
    </Drawer.Root>,
  );
  expect(part("popup")?.getAttribute("data-swipe-direction")).toBe("right");
});

test("a Close that is only its icon says so, and the icon is hidden from the name", () => {
  render(
    <Drawer.Root defaultOpen>
      <Drawer.Content aria-label="Settings">
        <Drawer.Close aria-label="Close" icon="x" />
        <Drawer.Close icon="x">Cancel</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>,
  );
  expect(screen.getByRole("dialog", { name: "Settings" })).toBeDefined();
  expect(screen.getByRole("button", { name: "Close" }).hasAttribute("data-icon-only")).toBe(true);
  expect(screen.getByRole("button", { name: "Cancel" }).hasAttribute("data-icon-only")).toBe(false);
});

test("Content takes the backdrop's and the viewport's props, and leaves the backdrop out on null", () => {
  const ref = createRef<HTMLDivElement>();
  const drawer = (backdrop: null | { className: string }) => (
    <Drawer.Root defaultOpen>
      <Drawer.Content aria-label="Settings" backdrop={backdrop} viewport={{ className: "box", ref }} />
    </Drawer.Root>
  );
  const { rerender } = render(drawer({ className: "dim" }));
  expect(part("backdrop")?.classList.contains("dim")).toBe(true);
  expect(ref.current?.classList.contains("box")).toBe(true);
  rerender(drawer(null));
  expect(part("backdrop")).toBeNull();
});

test("Content hands portal props on", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Drawer.Root>
      <Drawer.Content aria-label="Settings" container={container} keepMounted />
    </Drawer.Root>,
  );
  // kept while closed, and hidden
  expect(container.querySelector('[data-part="drawer-popup"]')?.hasAttribute("hidden")).toBe(true);
});

test("a trigger outside its Root opens it through a handle, with its payload", () => {
  const handle = Drawer.createHandle<string>();
  render(
    <>
      <Drawer.Trigger handle={handle} payload="report.pdf">
        About the report
      </Drawer.Trigger>
      <Drawer.Root handle={handle}>
        {({ payload }) => (
          <Drawer.Content>
            <Drawer.Title>About {payload}</Drawer.Title>
          </Drawer.Content>
        )}
      </Drawer.Root>
    </>,
  );
  fireEvent.click(screen.getByRole("button", { name: "About the report" }));
  expect(screen.getByRole("dialog", { name: "About report.pdf" })).toBeDefined();
});

test("the indent parts hear of a drawer under the same Provider, and the swipe area is out of the way", () => {
  render(
    <Drawer.Provider>
      <Drawer.IndentBackground />
      <Drawer.Indent>The page</Drawer.Indent>
      <Drawer.Root>
        <Drawer.SwipeArea />
        <Drawer.Trigger>Open</Drawer.Trigger>
        <Drawer.Content aria-label="Settings" />
      </Drawer.Root>
    </Drawer.Provider>,
  );
  expect(part("swipe-area")?.getAttribute("aria-hidden")).toBe("true");
  expect(part("swipe-area")?.getAttribute("data-swipe-direction")).toBe("up");
  expect(part("indent")?.hasAttribute("data-inactive")).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Open" }));
  expect(part("indent")?.hasAttribute("data-active")).toBe(true);
  expect(part("indent-background")?.hasAttribute("data-active")).toBe(true);
});
