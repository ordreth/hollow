import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test } from "vitest";
import { Dialog } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="dialog-${name}"]`);

test("the core alone opens a dialog that its title names and its description describes", async () => {
  render(
    <Dialog.Root>
      <Dialog.Trigger>Rename</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Rename the file</Dialog.Title>
        <Dialog.Description>The extension stays.</Dialog.Description>
        <Dialog.Close>Cancel</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>,
  );
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Rename" }));
  const dialog = screen.getByRole("dialog", { name: "Rename the file" });
  expect(document.getElementById(dialog.getAttribute("aria-describedby") ?? "")?.textContent).toBe(
    "The extension stays.",
  );
  for (const name of ["trigger", "backdrop", "viewport", "popup", "title", "description", "close"])
    expect(part(name), name).not.toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("a Close that is only its icon says so, and the icon is hidden from the name", () => {
  render(
    <Dialog.Root defaultOpen>
      <Dialog.Content aria-label="Settings">
        <Dialog.Close aria-label="Close" icon="x" />
        <Dialog.Close icon="x">Cancel</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>,
  );
  expect(screen.getByRole("dialog", { name: "Settings" })).toBeDefined();
  expect(screen.getByRole("button", { name: "Close" }).hasAttribute("data-icon-only")).toBe(true);
  expect(screen.getByRole("button", { name: "Cancel" }).hasAttribute("data-icon-only")).toBe(false);
});

test("Content takes the backdrop's and the viewport's props, and leaves the backdrop out on null", () => {
  const ref = createRef<HTMLDivElement>();
  const dialog = (backdrop: null | { className: string }) => (
    <Dialog.Root defaultOpen>
      <Dialog.Content aria-label="Settings" backdrop={backdrop} viewport={{ className: "box", ref }} />
    </Dialog.Root>
  );
  const { rerender } = render(dialog({ className: "dim" }));
  expect(part("backdrop")?.classList.contains("dim")).toBe(true);
  expect(ref.current?.classList.contains("box")).toBe(true);
  rerender(dialog(null));
  expect(part("backdrop")).toBeNull();
});

test("Content hands portal props on", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Dialog.Root>
      <Dialog.Content aria-label="Settings" container={container} keepMounted />
    </Dialog.Root>,
  );
  // kept while closed, and hidden
  expect(container.querySelector('[data-part="dialog-popup"]')?.hasAttribute("hidden")).toBe(true);
});

test("a trigger outside its Root opens it through a handle, with its payload", () => {
  const handle = Dialog.createHandle<string>();
  render(
    <>
      <Dialog.Trigger handle={handle} payload="report.pdf">
        Delete the report
      </Dialog.Trigger>
      <Dialog.Root handle={handle}>
        {({ payload }) => (
          <Dialog.Content>
            <Dialog.Title>Delete {payload}?</Dialog.Title>
          </Dialog.Content>
        )}
      </Dialog.Root>
    </>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Delete the report" }));
  expect(screen.getByRole("dialog", { name: "Delete report.pdf?" })).toBeDefined();
});
