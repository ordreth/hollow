import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ToggleGroup } from ".";

afterEach(cleanup);

const control = (name: string) => screen.getByRole("button", { name });
const down = () =>
  screen
    .getAllByRole("button")
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const press = async (name: string) => {
  await act(async () => {
    // click(), not fireEvent: it does nothing on a disabled button, as in a browser
    control(name).click();
  });
};
const key = async (name: string) => {
  await act(async () => {
    fireEvent.keyDown(document.activeElement as Element, { key: name });
  });
};
const focus = async (name: string) => {
  await act(async () => {
    control(name).focus();
  });
};

test("the core alone names its parts, and one is pressed at a time", async () => {
  const seen: string[][] = [];
  render(
    <ToggleGroup.Root aria-label="Side" onValueChange={(value) => seen.push(value)}>
      <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
      <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
    </ToggleGroup.Root>,
  );
  const root = screen.getByRole("group", { name: "Side" });
  expect(root.dataset.part).toBe("toggle-group-root");
  expect(root.hasAttribute("data-toggle-group")).toBe(true);
  expect(root.dataset.orientation).toBe("horizontal");
  expect(control("Left").dataset.part).toBe("toggle-group-item");
  expect(control("Left").hasAttribute("data-toggle-group-item")).toBe(true);

  await press("Left");
  expect(down()).toEqual(["Left"]);
  await press("Right");
  expect(down()).toEqual(["Right"]);
  await press("Right");
  expect(down()).toEqual([]);
  expect(seen).toEqual([["left"], ["right"], []]);
});

test("multiple keeps each one as it was left", async () => {
  render(
    <ToggleGroup.Root multiple defaultValue={["bold"]} aria-label="Style">
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup.Root>,
  );
  await press("Italic");
  expect(down()).toEqual(["Bold", "Italic"]);
  await press("Bold");
  expect(down()).toEqual(["Italic"]);
});

test("a controlled one can refuse to be left with nothing pressed", async () => {
  render(
    <ToggleGroup.Root
      value={["map"]}
      onValueChange={(value, details) => value.length === 0 && details.cancel()}
      aria-label="View"
    >
      <ToggleGroup.Item value="map">Map</ToggleGroup.Item>
      <ToggleGroup.Item value="list">List</ToggleGroup.Item>
    </ToggleGroup.Root>,
  );
  await press("Map");
  await press("List");
  expect(down()).toEqual(["Map"]);
});

test("one Tab stop, and the arrows move past a disabled one without pressing", async () => {
  render(
    <ToggleGroup.Root aria-label="Tools">
      <ToggleGroup.Item value="pick" disabled>
        Pick
      </ToggleGroup.Item>
      <ToggleGroup.Item value="rope">Rope</ToggleGroup.Item>
      <ToggleGroup.Item value="drill" disabled>
        Drill
      </ToggleGroup.Item>
      <ToggleGroup.Item value="lamp">Lamp</ToggleGroup.Item>
    </ToggleGroup.Root>,
  );
  // the first is out of use: the stop goes to the one after it
  await vi.waitFor(() => expect(control("Rope").tabIndex).toBe(0));
  expect(screen.getAllByRole("button").filter((button) => button.tabIndex === 0)).toHaveLength(1);
  await focus("Rope");
  await key("ArrowRight");
  expect(document.activeElement).toBe(control("Lamp"));
  await key("ArrowRight");
  expect(document.activeElement).toBe(control("Rope"));
  await key("End");
  expect(document.activeElement).toBe(control("Lamp"));
  await key("Home");
  expect(document.activeElement).toBe(control("Rope"));
  expect(down()).toEqual([]);
});

test("a disabled group, or one in a disabled fieldset, presses nothing", async () => {
  render(
    <>
      <ToggleGroup.Root aria-label="Shut" disabled>
        <ToggleGroup.Item value="one">One</ToggleGroup.Item>
      </ToggleGroup.Root>
      <fieldset disabled>
        <ToggleGroup.Root aria-label="Shut in">
          <ToggleGroup.Item value="two">Two</ToggleGroup.Item>
        </ToggleGroup.Root>
      </fieldset>
    </>,
  );
  await press("One");
  await press("Two");
  expect(down()).toEqual([]);
  expect(control("One").hasAttribute("data-disabled")).toBe(true);
});
