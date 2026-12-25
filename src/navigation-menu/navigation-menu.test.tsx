import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { NavigationMenu } from ".";

afterEach(cleanup);

const part = (name: string) => document.querySelector(`[data-part="navigation-menu-${name}"]`);

const menu = (props: Partial<Root> = {}) => (
  <NavigationMenu.Root aria-label="Site" {...props}>
    <NavigationMenu.List>
      <NavigationMenu.Item value="seeds">
        <NavigationMenu.Trigger icon={<svg data-testid="sign" />}>Seeds</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#beans">Beans</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#visit" active className="mine">
          Visit
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Popup aria-label="Panel">
      <NavigationMenu.Arrow />
    </NavigationMenu.Popup>
  </NavigationMenu.Root>
);
type Root = Parameters<typeof NavigationMenu.Root<string>>[0];

test("the core alone is a named nav of buttons and links, with the current page marked", () => {
  render(menu());
  expect(screen.getByRole("navigation", { name: "Site" }).getAttribute("data-part")).toBe("navigation-menu-root");
  expect(part("root")?.getAttribute("data-orientation")).toBe("horizontal");
  const trigger = screen.getByRole("button", { name: "Seeds" });
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(screen.getByTestId("sign").parentElement?.getAttribute("aria-hidden")).toBe("true");
  const visit = screen.getByRole("link", { name: "Visit" });
  expect(visit.getAttribute("aria-current")).toBe("page");
  expect(visit.className).toContain("mine");
  expect(part("popup")).toBeNull();
});

test("a press opens the panel of its button, and Escape reports why it closed", async () => {
  const changes: [string | null, string][] = [];
  render(menu({ onValueChange: (value, { reason }) => changes.push([value, reason]) }));
  const trigger = screen.getByRole("button", { name: "Seeds" });
  await act(async () => {
    fireEvent.click(trigger);
  });
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.getAttribute("aria-controls")).toBe(part("popup")?.id);
  for (const name of ["portal", "positioner", "popup", "viewport", "content", "arrow"]) {
    expect(part(name), name).not.toBeNull();
  }
  expect(part("popup")?.getAttribute("aria-label")).toBe("Panel");
  expect(screen.getByRole("link", { name: "Beans" }).getAttribute("data-part")).toBe("navigation-menu-link");
  await act(async () => {
    fireEvent.keyDown(screen.getByRole("link", { name: "Beans" }), { key: "Escape" });
  });
  expect(changes).toEqual([
    ["seeds", "trigger-press"],
    [null, "escape-key"],
  ]);
});

test("Popup takes its portal, its backdrop and the way the list goes", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <NavigationMenu.Root defaultValue="one" orientation="vertical">
      <NavigationMenu.List>
        <NavigationMenu.Item value="one">
          <NavigationMenu.Trigger>One</NavigationMenu.Trigger>
          <NavigationMenu.Content>First</NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup container={container} backdrop={{ className: "dim" }} side="right" />
    </NavigationMenu.Root>,
  );
  expect(container.querySelector('[data-part="navigation-menu-popup"]')?.textContent).toContain("First");
  expect(container.querySelector('[data-part="navigation-menu-backdrop"]')?.className).toContain("dim");
  expect(part("root")?.getAttribute("data-orientation")).toBe("vertical");
});
