import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Select } from ".";

test("the core alone names itself and shows the label of the value", () => {
  render(
    <Select.Root items={[{ value: "pt", label: "Português" }]} defaultValue="pt">
      <Select.Trigger aria-label="Language">
        <Select.Value />
      </Select.Trigger>
    </Select.Root>,
  );
  const trigger = screen.getByRole("combobox", { name: "Language" });
  expect(trigger.textContent).toBe("Português");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

test("Content hands portal props on", () => {
  const container = document.body.appendChild(document.createElement("div"));
  render(
    <Select.Root defaultOpen>
      <Select.Trigger aria-label="Language" />
      <Select.Content container={container}>
        <Select.Item value="pt">Português</Select.Item>
      </Select.Content>
    </Select.Root>,
  );
  expect(container.querySelector('[data-part="select-popup"]')).not.toBeNull();
});

test("a group is named by its label", () => {
  render(
    <Select.Root defaultOpen>
      <Select.Trigger aria-label="Food" />
      <Select.Content>
        <Select.Group>
          <Select.GroupLabel>Fruits</Select.GroupLabel>
          <Select.Item value="apple">Apple</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select.Root>,
  );
  expect(screen.getByRole("group", { name: "Fruits" })).toBeDefined();
});
