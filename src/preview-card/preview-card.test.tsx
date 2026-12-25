import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { PreviewCard } from ".";

afterEach(cleanup);

const popup = () => document.querySelector('[data-part="preview-card-popup"]');

test("the core alone is a link with no role or state added, and controlled it opens and closes", async () => {
  const changes: [boolean, string][] = [];
  const card = (open: boolean) => (
    <PreviewCard.Root open={open} onOpenChange={(next, { reason }) => changes.push([next, reason])}>
      <PreviewCard.Trigger href="#tides">Tides</PreviewCard.Trigger>
      <PreviewCard.Content>High water at noon</PreviewCard.Content>
    </PreviewCard.Root>
  );
  const view = render(card(false));
  const link = screen.getByRole("link", { name: "Tides" });
  expect(link.getAttribute("href")).toBe("#tides");
  expect(popup()).toBeNull();

  view.rerender(card(true));
  expect(popup()?.textContent).toBe("High water at noon");
  // the card is extra to the link: nothing announces it or ties it to the link
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByRole("tooltip")).toBeNull();
  for (const attribute of ["aria-describedby", "aria-haspopup", "aria-expanded"]) {
    expect(link.hasAttribute(attribute)).toBe(false);
  }
  await act(async () => {
    fireEvent.keyDown(link, { key: "Escape" });
  });
  expect(changes).toEqual([[false, "escape-key"]]);
});

test("a part passes its props on, and Content its portal props", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <PreviewCard.Root defaultOpen>
      <PreviewCard.Trigger href="#docs" className="mine">
        Docs
      </PreviewCard.Trigger>
      <PreviewCard.Content container={container} className="words">
        <PreviewCard.Arrow data-testid="arrow" />
        Read them
      </PreviewCard.Content>
    </PreviewCard.Root>,
  );
  const link = screen.getByRole("link", { name: "Docs" });
  expect(link.getAttribute("data-part")).toBe("preview-card-trigger");
  expect(link.className).toContain("mine");
  expect(container.querySelector('[data-part="preview-card-popup"]')?.className).toContain("words");
  expect(screen.getByTestId("arrow").getAttribute("aria-hidden")).toBe("true");
});

test("one card serves several links through a handle", () => {
  const handle = PreviewCard.createHandle<string>();
  render(
    <>
      <PreviewCard.Trigger handle={handle} payload="The harbour" href="#harbour" id="harbour">
        Harbour
      </PreviewCard.Trigger>
      <PreviewCard.Trigger handle={handle} payload="The lighthouse" href="#light" id="light">
        Light
      </PreviewCard.Trigger>
      <PreviewCard.Root handle={handle} defaultOpen defaultTriggerId="light">
        {({ payload }) => (
          <PreviewCard.Content>
            <PreviewCard.Viewport>{payload}</PreviewCard.Viewport>
          </PreviewCard.Content>
        )}
      </PreviewCard.Root>
    </>,
  );
  expect(popup()?.textContent).toBe("The lighthouse");
  expect(screen.getByRole("link", { name: "Light" }).hasAttribute("data-popup-open")).toBe(true);
});
