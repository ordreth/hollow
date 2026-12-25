import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Accordion } from ".";
import { ChevronIcon } from "./icons";

afterEach(cleanup);

const trigger = (name: string) => screen.getByRole("button", { name });
const open = (name: string) => trigger(name).getAttribute("aria-expanded");
const press = async (name: string) => {
  await act(async () => {
    fireEvent.click(trigger(name));
  });
};

const items = (names: string[], disabled?: string) =>
  names.map((name) => (
    <Accordion.Item key={name} value={name} disabled={name === disabled}>
      <Accordion.Header>
        <Accordion.Trigger icon={name === "Rope" ? <ChevronIcon /> : undefined}>{name}</Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>About the {name}.</Accordion.Content>
    </Accordion.Item>
  ));

test("the core alone names its parts, ties a panel to its trigger and places the sign", async () => {
  const { container } = render(<Accordion.Root>{items(["Rope", "Lamp"])}</Accordion.Root>);
  const part = (name: string) => container.querySelectorAll(`[data-part="accordion-${name}"]`);
  expect(part("root")).toHaveLength(1);
  expect(part("item")).toHaveLength(2);
  expect(part("panel")).toHaveLength(0);
  expect(trigger("Rope").parentElement?.tagName).toBe("H3");
  expect(trigger("Rope").parentElement?.dataset.part).toBe("accordion-header");

  const [drawn, empty] = [...part("icon")] as HTMLElement[];
  expect(drawn?.getAttribute("aria-hidden")).toBe("true");
  expect(drawn?.querySelector("svg")).not.toBeNull();
  // the stylesheet's chevron has somewhere to go
  expect(empty?.childNodes).toHaveLength(0);

  await press("Rope");
  const panel = screen.getByRole("region", { name: "Rope" });
  expect(panel.dataset.part).toBe("accordion-panel");
  expect(panel.id).toBe(trigger("Rope").getAttribute("aria-controls"));
  expect(panel.querySelector('[data-part="accordion-body"]')?.textContent).toBe("About the Rope.");
});

test("one is open at a time, and pressing it again shuts it", async () => {
  const seen: unknown[] = [];
  render(
    <Accordion.Root defaultValue={["Rope"]} onValueChange={(value) => seen.push(value)}>
      {items(["Rope", "Lamp"])}
    </Accordion.Root>,
  );
  await press("Lamp");
  expect([open("Rope"), open("Lamp")]).toEqual(["false", "true"]);
  await press("Lamp");
  expect([open("Rope"), open("Lamp")]).toEqual(["false", "false"]);
  expect(seen).toEqual([["Lamp"], []]);
});

test("with multiple, many stay open", async () => {
  render(<Accordion.Root multiple>{items(["Rope", "Lamp"])}</Accordion.Root>);
  await press("Rope");
  await press("Lamp");
  expect([open("Rope"), open("Lamp")]).toEqual(["true", "true"]);
});

test("a disabled item does not open, and a disabled root stops them all", async () => {
  const { rerender } = render(<Accordion.Root>{items(["Rope", "Lamp"], "Lamp")}</Accordion.Root>);
  await press("Lamp");
  expect(open("Lamp")).toBe("false");
  expect(trigger("Lamp").hasAttribute("data-disabled")).toBe(true);
  rerender(<Accordion.Root disabled>{items(["Rope", "Lamp"])}</Accordion.Root>);
  await press("Rope");
  expect(open("Rope")).toBe("false");
});

test("hiddenUntilFound keeps a shut panel for the browser to search, and a match opens it", async () => {
  const { container } = render(<Accordion.Root hiddenUntilFound>{items(["Rope"])}</Accordion.Root>);
  const panel = container.querySelector('[data-part="accordion-panel"]') as HTMLElement;
  expect(panel.getAttribute("hidden")).toBe("until-found");
  expect(panel.textContent).toBe("About the Rope.");
  await act(async () => {
    panel.dispatchEvent(new Event("beforematch"));
  });
  expect(open("Rope")).toBe("true");
});
