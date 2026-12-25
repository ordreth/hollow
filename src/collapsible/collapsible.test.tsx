import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Collapsible } from ".";
import { ChevronIcon } from "./icons";

afterEach(cleanup);

const trigger = () => screen.getByRole("button", { name: "Log" });
const press = async () => {
  await act(async () => {
    fireEvent.click(trigger());
  });
};
const part = (name: string) => document.querySelector<HTMLElement>(`[data-part="collapsible-${name}"]`);

test("the core alone names its parts, shows, hides and places the sign", async () => {
  const seen: boolean[] = [];
  render(
    <Collapsible.Root onOpenChange={(open) => seen.push(open)}>
      <Collapsible.Trigger icon={<ChevronIcon />}>Log</Collapsible.Trigger>
      <Collapsible.Content>Two ropes.</Collapsible.Content>
    </Collapsible.Root>,
  );
  expect(part("root")).not.toBeNull();
  expect(part("icon")?.getAttribute("aria-hidden")).toBe("true");
  expect(part("icon")?.querySelector("svg")).not.toBeNull();
  expect(part("panel")).toBeNull();

  await press();
  expect(trigger().getAttribute("aria-expanded")).toBe("true");
  expect(part("panel")?.id).toBe(trigger().getAttribute("aria-controls"));
  expect(part("body")?.textContent).toBe("Two ropes.");

  await press();
  expect(part("panel")).toBeNull();
  expect(seen).toEqual([true, false]);
});

test("a disabled one stays as it is, open or shut", async () => {
  render(
    <Collapsible.Root disabled defaultOpen>
      <Collapsible.Trigger>Log</Collapsible.Trigger>
      <Collapsible.Content>Two ropes.</Collapsible.Content>
    </Collapsible.Root>,
  );
  await press();
  expect(trigger().getAttribute("aria-expanded")).toBe("true");
  expect(trigger().hasAttribute("data-disabled")).toBe(true);
});

test("hiddenUntilFound keeps a shut panel for the browser to search, and a match opens it", async () => {
  render(
    <Collapsible.Root>
      <Collapsible.Trigger>Log</Collapsible.Trigger>
      <Collapsible.Content hiddenUntilFound>Two ropes.</Collapsible.Content>
    </Collapsible.Root>,
  );
  expect(part("panel")?.getAttribute("hidden")).toBe("until-found");
  await act(async () => {
    part("panel")?.dispatchEvent(new Event("beforematch"));
  });
  expect(trigger().getAttribute("aria-expanded")).toBe("true");
});
