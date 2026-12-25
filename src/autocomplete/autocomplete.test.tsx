import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Autocomplete } from ".";

afterEach(cleanup);

const languages = ["English", "Português"];

const list = (
  <Autocomplete.List>
    {(language: string) => (
      <Autocomplete.Item key={language} value={language}>
        {language}
      </Autocomplete.Item>
    )}
  </Autocomplete.List>
);

test("the core alone takes a name from a label and holds any text", () => {
  render(
    <Autocomplete.Root items={languages} defaultValue="Latin">
      <label htmlFor="language">Language</label>
      <Autocomplete.Input id="language" />
    </Autocomplete.Root>,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Language" });
  expect(input.value).toBe("Latin");
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

test("typing narrows the suggestions, and the text stays when nothing is left", () => {
  const typed: string[] = [];
  render(
    <Autocomplete.Root items={languages} defaultOpen onValueChange={(value) => typed.push(value)}>
      <Autocomplete.Input aria-label="Language" />
      <Autocomplete.Content>
        <Autocomplete.Empty>Nothing like it.</Autocomplete.Empty>
        {list}
      </Autocomplete.Content>
    </Autocomplete.Root>,
  );
  const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Language" });
  // Intl.Collator: the accent does not have to be typed
  fireEvent.change(input, { target: { value: "portugues" } });
  expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Português"]);
  fireEvent.change(input, { target: { value: "Elvish" } });
  expect(screen.queryAllByRole("option")).toEqual([]);
  expect(screen.getByText("Nothing like it.")).toBeDefined();
  expect(input.value).toBe("Elvish");
  expect(typed).toEqual(["portugues", "Elvish"]);
});

test("Clear empties the field, and its icon is hidden from a screen reader", () => {
  render(
    <Autocomplete.Root items={languages} defaultValue="Eng">
      <Autocomplete.InputGroup>
        <Autocomplete.Input aria-label="Language" />
        <Autocomplete.Clear aria-label="Clear" icon="x" />
      </Autocomplete.InputGroup>
    </Autocomplete.Root>,
  );
  expect(screen.getByText("x").getAttribute("aria-hidden")).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(screen.getByRole<HTMLInputElement>("combobox", { name: "Language" }).value).toBe("");
});

test("an item's leading slot adds nothing to its name", () => {
  render(
    <Autocomplete.Root items={languages} defaultOpen>
      <Autocomplete.Input aria-label="Language" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {(language: string) => (
            <Autocomplete.Item key={language} value={language} leading="*">
              {language}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>,
  );
  expect(screen.getByRole("option", { name: "English" })).toBeDefined();
});

test("Content hands portal props on", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Autocomplete.Root items={languages} defaultOpen>
      <Autocomplete.Input aria-label="Language" />
      <Autocomplete.Content container={container}>{list}</Autocomplete.Content>
    </Autocomplete.Root>,
  );
  expect(container.querySelector('[data-part="autocomplete-popup"]')).not.toBeNull();
});
