import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { type RootProps, Tabs } from ".";

afterEach(cleanup);

const tab = (name: string) => screen.getByRole("tab", { name });
const press = async (element: Element) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const selected = () => screen.getAllByRole("tab").map((each) => each.getAttribute("aria-selected"));
const panel = () => screen.getByRole("tabpanel");

function Coast(props: RootProps) {
  return (
    <Tabs.Root {...props}>
      <Tabs.List aria-label="Coast">
        <Tabs.Tab value="shore">Shore</Tabs.Tab>
        <Tabs.Tab value="sea">Sea</Tabs.Tab>
        <Tabs.Tab value="deep" disabled>
          Deep
        </Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="shore">Sand.</Tabs.Panel>
      <Tabs.Panel value="sea">Salt.</Tabs.Panel>
      <Tabs.Panel value="deep">Dark.</Tabs.Panel>
    </Tabs.Root>
  );
}

test("the core alone names the parts, joins tab and panel, and changes by a press", async () => {
  const seen: unknown[] = [];
  render(<Coast defaultValue="shore" onValueChange={(value) => seen.push(value)} />);
  expect(screen.getByRole("tablist", { name: "Coast" }).dataset.part).toBe("tabs-list");
  expect(tab("Shore").dataset.part).toBe("tabs-tab");
  expect(tab("Shore").dataset.tabsTab).toBe("");
  expect(panel().dataset.part).toBe("tabs-panel");
  expect(panel().closest('[data-part="tabs-root"]')).not.toBeNull();
  expect(selected()).toEqual(["true", "false", "false"]);
  expect(panel().textContent).toBe("Sand.");
  expect(panel().getAttribute("aria-labelledby")).toBe(tab("Shore").id);
  expect(tab("Shore").getAttribute("aria-controls")).toBe(panel().id);

  await press(tab("Sea"));
  expect(selected()).toEqual(["false", "true", "false"]);
  expect(panel().textContent).toBe("Salt.");
  expect(seen).toEqual(["sea"]);

  await press(tab("Deep"));
  expect(tab("Deep").getAttribute("aria-disabled")).toBe("true");
  expect(seen).toEqual(["sea"]);
});

test("controlled, it follows the value and not the press", async () => {
  const { rerender } = render(<Coast value="shore" />);
  await press(tab("Sea"));
  expect(selected()).toEqual(["true", "false", "false"]);
  rerender(<Coast value="sea" />);
  expect(tab("Sea").getAttribute("aria-selected")).toBe("true");
});

test("props pass on, and the indicator is only a decoration", () => {
  render(
    <Tabs.Root className="mine" orientation="vertical" data-extra="yes">
      <Tabs.List aria-label="Coast" className="list">
        <Tabs.Tab value={0} className="one">
          Shore
        </Tabs.Tab>
        <Tabs.Indicator className="bar" />
      </Tabs.List>
      <Tabs.Panel value={0} className="pane">
        Sand.
      </Tabs.Panel>
    </Tabs.Root>,
  );
  const list = screen.getByRole("tablist");
  expect(list.getAttribute("aria-orientation")).toBe("vertical");
  expect(list.className).toBe("list");
  expect(list.parentElement?.className).toBe("mine");
  expect(list.parentElement?.dataset.extra).toBe("yes");
  expect(tab("Shore").className).toBe("one");
  expect(panel().className).toBe("pane");
  const indicator = list.querySelector<HTMLElement>('[data-part="tabs-indicator"]');
  expect(indicator?.getAttribute("role")).toBe("presentation");
  expect(indicator?.className).toBe("bar");
});
