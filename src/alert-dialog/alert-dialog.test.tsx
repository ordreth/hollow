import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { AlertDialog } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="alert-dialog-${name}"]`);

test("the core alone asks a question that its title names and its description describes", async () => {
  render(
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Delete the file?</AlertDialog.Title>
        <AlertDialog.Description>It does not come back.</AlertDialog.Description>
        <AlertDialog.Close>Keep it</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  expect(screen.queryByRole("alertdialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  const dialog = screen.getByRole("alertdialog", { name: "Delete the file?" });
  expect(document.getElementById(dialog.getAttribute("aria-describedby") ?? "")?.textContent).toBe(
    "It does not come back.",
  );
  for (const name of ["trigger", "portal", "backdrop", "viewport", "popup", "title", "description", "close"])
    expect(part(name), name).not.toBeNull();
  // nothing of it goes by the names of Dialog, whose stylesheet would dress it too
  expect(document.querySelector('[data-part^="dialog-"]')).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Keep it" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
});

test("a press beside it is not an answer, and Escape says why it closed", async () => {
  const reasons: string[] = [];
  render(
    <AlertDialog.Root defaultOpen onOpenChange={(_, details) => reasons.push(details.reason)}>
      <AlertDialog.Content aria-label="Sure?">
        <AlertDialog.Close>No</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  const backdrop = part("backdrop") as Element;
  fireEvent.pointerDown(backdrop);
  fireEvent.mouseDown(backdrop);
  fireEvent.click(backdrop);
  expect(screen.getByRole("alertdialog", { name: "Sure?" })).toBeDefined();
  expect(reasons).toEqual([]);
  fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  expect(reasons).toEqual(["escape-key"]);
});

test("a Close that is only its icon says so, and the icon is hidden from the name", () => {
  render(
    <AlertDialog.Root defaultOpen>
      <AlertDialog.Content aria-label="Sure?">
        <AlertDialog.Close aria-label="Never mind" icon="x" />
        <AlertDialog.Close icon="x">No</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  expect(screen.getByRole("button", { name: "Never mind" }).hasAttribute("data-icon-only")).toBe(true);
  expect(screen.getByRole("button", { name: "No" }).hasAttribute("data-icon-only")).toBe(false);
});

test("a trigger outside its Root opens it through a handle, with its payload", () => {
  const handle = AlertDialog.createHandle<string>();
  render(
    <>
      <AlertDialog.Trigger handle={handle} payload="report.pdf">
        Delete the report
      </AlertDialog.Trigger>
      <AlertDialog.Root handle={handle}>
        {({ payload }) => (
          <AlertDialog.Content>
            <AlertDialog.Title>Delete {payload}?</AlertDialog.Title>
          </AlertDialog.Content>
        )}
      </AlertDialog.Root>
    </>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Delete the report" }));
  expect(screen.getByRole("alertdialog", { name: "Delete report.pdf?" })).toBeDefined();
});
