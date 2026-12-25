import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Combobox } from ".";

afterEach(cleanup);

const languages = [
  { value: "en", label: "English" },
  { value: "pt", label: "Português" },
];

const list = (
  <Combobox.List>
    {(item: (typeof languages)[number]) => (
      <Combobox.Item key={item.value} value={item}>
        {item.label}
      </Combobox.Item>
    )}
  </Combobox.List>
);

test("the core alone takes a name from a label and shows the label of the value", () => {
  render(
    <Combobox.Root items={languages} defaultValue={languages[1]}>
      <label htmlFor="language">Language</label>
      <Combobox.Input id="language" />
    </Combobox.Root>,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Language" });
  expect(input.value).toBe("Português");
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

test("typing narrows the list, and Empty speaks when nothing is left", () => {
  render(
    <Combobox.Root items={languages} defaultOpen>
      <Combobox.Input aria-label="Language" />
      <Combobox.Content>
        <Combobox.Empty>No match.</Combobox.Empty>
        {list}
      </Combobox.Content>
    </Combobox.Root>,
  );
  const input = screen.getByRole("combobox", { name: "Language" });
  expect(screen.queryByText("No match.")).toBeNull();
  // Intl.Collator: the accent does not have to be typed
  fireEvent.change(input, { target: { value: "portugues" } });
  expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Português"]);
  fireEvent.change(input, { target: { value: "zz" } });
  expect(screen.queryAllByRole("option")).toEqual([]);
  expect(screen.getByText("No match.")).toBeDefined();
});

test("Label names a trigger whose input is inside the popup", () => {
  render(
    <Combobox.Root items={languages}>
      <Combobox.Label>Language</Combobox.Label>
      <Combobox.Trigger>
        <Combobox.Value placeholder="None" />
      </Combobox.Trigger>
      <Combobox.Content aria-label="Pick a language">
        <Combobox.Input aria-label="Search" />
        {list}
      </Combobox.Content>
    </Combobox.Root>,
  );
  expect(screen.getByRole("combobox", { name: "Language" }).textContent).toBe("None");
});

test("a chip is removed by its button", () => {
  render(
    <Combobox.Root multiple items={languages} defaultValue={[...languages]}>
      <Combobox.InputGroup>
        <Combobox.Chips>
          <Combobox.Value>
            {(chosen: typeof languages) =>
              chosen.map((item) => (
                <Combobox.Chip key={item.value}>
                  {item.label}
                  <Combobox.ChipRemove aria-label={`Remove ${item.label}`} icon="x" />
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input aria-label="Languages" />
        </Combobox.Chips>
      </Combobox.InputGroup>
    </Combobox.Root>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Remove English" }));
  expect(screen.queryByRole("button", { name: "Remove English" })).toBeNull();
  expect(screen.getByRole("button", { name: "Remove Português" })).toBeDefined();
});

test("Content hands portal props on", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Combobox.Root items={languages} defaultOpen>
      <Combobox.Input aria-label="Language" />
      <Combobox.Content container={container}>{list}</Combobox.Content>
    </Combobox.Root>,
  );
  expect(container.querySelector('[data-part="combobox-popup"]')).not.toBeNull();
});
