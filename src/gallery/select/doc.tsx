import { Select } from "../../select";
import { CheckIcon, ChevronIcon } from "../../select/icons";
import { springPopup } from "../../select/motion";
import "../../select/select.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Basic from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import PlanForm from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Grouped from "./examples/grouped";
import groupedSource from "./examples/grouped.tsx?raw";
import TimeZone from "./examples/long";
import longSource from "./examples/long.tsx?raw";
import Multiple from "./examples/multiple";
import multipleSource from "./examples/multiple.tsx?raw";
import People from "./examples/people";
import peopleSource from "./examples/people.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";
import { shells } from "./shells";

function KeyboardSpecimen() {
  return (
    <Select.Root items={shells}>
      <Select.Label>Type here</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value placeholder="Pick a shell" />
      </Select.Trigger>
      <Select.Content render={springPopup} side="right" align="start">
        {shells.map((shell) => (
          <Select.Item key={shell.value} value={shell.value} indicator={<CheckIcon />}>
            {shell.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Select } from "@ordreth/hollow/select";
// each of these only if you want it
import "@ordreth/hollow/select/select.css";
import { CheckIcon, ChevronIcon } from "@ordreth/hollow/select/icons";
import { springPopup } from "@ordreth/hollow/select/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "basic",
      title: "A value from a list",
      text: "Root holds the value. Trigger, Content and Item are parts you arrange, with the props of Base UI.",
      Demo: Basic,
      source: published(basicSource),
    },
    {
      id: "grouped",
      title: "Grouped options",
      text: "Each group is announced with its label, and a separator draws the line between them.",
      Demo: Grouped,
      source: published(groupedSource),
    },
    {
      id: "multiple",
      title: "Several at once",
      text: "One prop, multiple, turns the value into an array and keeps the popup open while you choose.",
      Demo: Multiple,
      source: published(multipleSource),
    },
    {
      id: "people",
      title: "Objects, not just strings",
      text: "Values can be whole records. Put an avatar in the leading slot, and disable whoever cannot be picked.",
      Demo: People,
      source: published(peopleSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "Inside a Base UI field it submits by name, validates, and marks itself invalid. Try saving it empty.",
      Demo: PlanForm,
      source: published(formSource),
    },
    {
      id: "long",
      title: "A long list",
      text: "Hundreds of time zones. Open it and type the first letters of the one you want.",
      Demo: TimeZone,
      source: published(longSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Empty, filled, read only, disabled and invalid, side by side.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space", "↓", "↑"], match: ["Enter", " ", "ArrowDown", "ArrowUp"], does: "Open the list" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Move to the next or previous option" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Move to the first or last option" },
    { caps: ["A–Z"], match: ["a-z"], does: "Jump to the option that starts with what you type" },
    { caps: ["Enter"], match: ["Enter"], does: "Choose, close and return to the trigger" },
    { caps: ["Esc"], match: ["Escape"], does: "Close and keep the old value" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds the value and whether it is open. It is Base UI's Select.Root, with every prop it has.",
      props: [
        ["value, defaultValue", "Value | null", "The chosen value, controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when the choice changes."],
        ["items", "{ value, label }[]", "Lets Value show the label before the list has opened."],
        ["multiple", "boolean", "The value becomes an array and the popup stays open."],
        ["name, required", "string, boolean", "Takes part in a form."],
        ["disabled, readOnly", "boolean", "Cannot be used, or can be looked at but not changed."],
        ["open, onOpenChange", "boolean, function", "Controls the popup."],
        ["itemToStringLabel, itemToStringValue", "(value) => string", "For values that are objects."],
      ],
    },
    {
      part: "Label",
      text: "Names the trigger. Use it, or give the trigger an aria-label.",
      props: [],
    },
    {
      part: "Trigger",
      text: "The button that opens the list.",
      props: [["icon", "ReactNode", "Sign that it opens. Decorative."]],
    },
    {
      part: "Value",
      text: "The label of what is chosen.",
      props: [["placeholder", "ReactNode", "Shown while nothing is chosen."]],
    },
    {
      part: "Content",
      text: "The portal, positioner, popup and list in one. Popup props go to the popup.",
      props: [
        ["side", '"bottom" (default) | "top" | "left" | "right"', "Where it opens."],
        ["align", '"center" (default) | "start" | "end"', "How it lines up with the trigger."],
        ["sideOffset", "number, 4 by default", "Distance from the trigger."],
        ["alignItemWithTrigger", "boolean, false by default", "Lays the chosen item over the trigger."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container", "HTMLElement", "Where the portal goes."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Item",
      text: "One option.",
      props: [
        ["value", "Value", "What choosing it gives."],
        ["leading", "ReactNode", "Before the text. Decorative."],
        ["indicator", "ReactNode", "Shown while the item is selected."],
        ["disabled", "boolean", "Cannot be chosen."],
        ["label", "string", "What typing matches, when the children are not plain text."],
      ],
    },
    {
      part: "Group, GroupLabel, Separator",
      text: "A named set of items, its name, and a line between sets.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: select-label, select-trigger, select-popup, select-item…"],
    ["data-popup-open", "On the trigger while the list is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-selected", "On the chosen item"],
    ["data-disabled", "On anything that cannot be used"],
    ["data-invalid", "On the trigger inside an invalid field"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
