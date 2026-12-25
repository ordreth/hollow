import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Tooltip } from ".";

afterEach(cleanup);

const popup = () => document.querySelector('[data-part="tooltip-popup"]');

test("the core alone is a named button, and focus shows the words", async () => {
  render(
    <Tooltip.Root>
      <Tooltip.Trigger aria-label="Bold">B</Tooltip.Trigger>
      <Tooltip.Content>Bold, Ctrl+B</Tooltip.Content>
    </Tooltip.Root>,
  );
  const trigger = screen.getByRole("button", { name: "Bold" });
  // a button that would submit a form by being asked what it does is a trap
  expect(trigger.getAttribute("type")).toBe("button");
  expect(popup()).toBeNull();
  await act(async () => trigger.focus());
  expect(popup()?.textContent).toBe("Bold, Ctrl+B");
  await act(async () => {
    fireEvent.keyDown(trigger, { key: "Escape" });
  });
  expect(popup()).toBeNull();
});

test("the popup is for the eyes only: no role, and nothing tied to the trigger", () => {
  render(
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger aria-label="Bold">B</Tooltip.Trigger>
      <Tooltip.Content>Bold</Tooltip.Content>
    </Tooltip.Root>,
  );
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(screen.getByRole("button", { name: "Bold" }).hasAttribute("aria-describedby")).toBe(false);
});

test("a part passes its props on, and Content its portal props", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger className="mine" render={<a href="#docs">Docs</a>} />
      <Tooltip.Content container={container} className="words">
        <Tooltip.Arrow data-testid="arrow" />
        Read them
      </Tooltip.Content>
    </Tooltip.Root>,
  );
  const link = screen.getByRole("link", { name: "Docs" });
  expect(link.getAttribute("data-part")).toBe("tooltip-trigger");
  expect(link.className).toContain("mine");
  expect(container.querySelector('[data-part="tooltip-popup"]')?.className).toContain("words");
  expect(screen.getByTestId("arrow").getAttribute("aria-hidden")).toBe("true");
});

test("one tooltip serves several triggers through a handle", async () => {
  const handle = Tooltip.createHandle<string>();
  render(
    <>
      <Tooltip.Trigger handle={handle} payload="Cut the selection" aria-label="Cut">
        x
      </Tooltip.Trigger>
      <Tooltip.Trigger handle={handle} payload="Copy the selection" aria-label="Copy">
        c
      </Tooltip.Trigger>
      <Tooltip.Root handle={handle}>
        {({ payload }) => (
          <Tooltip.Content>
            <Tooltip.Viewport>{payload}</Tooltip.Viewport>
          </Tooltip.Content>
        )}
      </Tooltip.Root>
    </>,
  );
  await act(async () => screen.getByRole("button", { name: "Copy" }).focus());
  expect(popup()?.textContent).toBe("Copy the selection");
});
