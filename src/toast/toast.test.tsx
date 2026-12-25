import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { type ProviderProps, Toast, type ToastObject, type ViewportProps } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="toast-${name}"]`);
const roots = () => document.querySelectorAll('[data-part="toast-root"]');

function Toasts() {
  return Toast.useToastManager().toasts.map((toast: ToastObject) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Action />
        <Toast.Close aria-label="Dismiss" icon="x" />
      </Toast.Content>
    </Toast.Root>
  ));
}

function Save({ undo }: { undo: () => void }) {
  const { add } = Toast.useToastManager();
  const save = () =>
    add({
      title: "Saved",
      description: "All of it.",
      type: "success",
      actionProps: { children: "Undo", onClick: undo },
    });
  return (
    <button type="button" onClick={save}>
      Save
    </button>
  );
}

const app = (provider: ProviderProps = {}, viewport: ViewportProps = {}, undo = () => {}) => (
  <Toast.Provider {...provider}>
    <Save undo={undo} />
    <Toast.Viewport {...viewport}>
      <Toasts />
    </Toast.Viewport>
  </Toast.Provider>
);

test("the core alone shows a toast added from a component, named and described", async () => {
  const undo = vi.fn();
  render(app({}, {}, undo));
  expect(screen.getByRole("region", { name: "Notifications" })).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  const toast = screen.getByRole("dialog", { name: "Saved" });
  expect(document.getElementById(toast.getAttribute("aria-describedby") ?? "")?.textContent).toBe("All of it.");
  expect(toast.getAttribute("data-type")).toBe("success");
  for (const name of ["viewport", "root", "content", "title", "description", "action", "close"])
    expect(part(name), name).not.toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(undo).toHaveBeenCalledOnce();
  // the action does not close it; the Close does, though it is kept from screen readers while the stack is closed
  const close = part("close") as HTMLElement;
  expect(close.getAttribute("aria-label")).toBe("Dismiss");
  expect(close.hasAttribute("data-icon-only")).toBe(true);
  fireEvent.click(close);
  await waitFor(() => expect(roots()).toHaveLength(0));
});

test("a manager adds and closes from outside React", async () => {
  const manager = Toast.createToastManager();
  render(app({ toastManager: manager }));
  let id = "";
  act(() => {
    id = manager.add({ title: "From afar", priority: "high" });
  });
  // high priority interrupts: a second copy says it as an alert
  expect(screen.getByRole("alert").textContent).toBe("From afar");
  expect(part("root")?.getAttribute("role")).toBe("alertdialog");
  // nothing to do, nothing to press
  expect(part("action")).toBeNull();
  act(() => manager.close(id));
  await waitFor(() => expect(roots()).toHaveLength(0));
});

test("Viewport hands its props on, to the portal too", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(app({}, { container, className: "corner", "aria-label": "News" }));
  const viewport = screen.getByRole("region", { name: "News" });
  expect(viewport.classList.contains("corner")).toBe(true);
  expect(container.contains(viewport)).toBe(true);
});

test("over the limit the oldest is marked, not dropped", () => {
  render(app({ limit: 1 }));
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect([...roots()].map((toast) => toast.hasAttribute("data-limited"))).toEqual([false, true]);
});
