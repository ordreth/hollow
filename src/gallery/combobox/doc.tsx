import { Combobox } from "../../combobox";
import { CheckIcon, CloseIcon } from "../../combobox/icons";
import { springPopup } from "../../combobox/motion";
import "../../combobox/combobox.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Packages from "./examples/async";
import asyncSource from "./examples/async.tsx?raw";
import Basic from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import CityForm from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Grouped from "./examples/grouped";
import groupedSource from "./examples/grouped.tsx?raw";
import TimeZone from "./examples/long";
import longSource from "./examples/long.tsx?raw";
import Multiple from "./examples/multiple";
import multipleSource from "./examples/multiple.tsx?raw";
import People from "./examples/people";
import peopleSource from "./examples/people.tsx?raw";
import Country from "./examples/popup";
import popupSource from "./examples/popup.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";
import { type Shell, shells } from "./shells";

function KeyboardSpecimen() {
  return (
    <Combobox.Root multiple items={shells} autoHighlight>
      <label htmlFor="type-here">Type here</label>
      <Combobox.InputGroup style={{ width: "17rem" }}>
        <Combobox.Chips>
          <Combobox.Value>
            {(chosen: Shell[]) =>
              chosen.map((shell) => (
                <Combobox.Chip key={shell.value}>
                  {shell.label}
                  <Combobox.ChipRemove aria-label={`Remove ${shell.label}`} icon={<CloseIcon />} />
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input id="type-here" placeholder="Pick shells" />
        </Combobox.Chips>
      </Combobox.InputGroup>
      <Combobox.Content render={springPopup}>
        <Combobox.Empty>No shell by that name.</Combobox.Empty>
        <Combobox.List>
          {(shell: Shell) => (
            <Combobox.Item key={shell.value} value={shell} indicator={<CheckIcon />}>
              {shell.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Combobox } from "@ordreth/hollow/combobox";
// each of these only if you want it
import "@ordreth/hollow/combobox/combobox.css";
import { CheckIcon, ChevronIcon, CloseIcon } from "@ordreth/hollow/combobox/icons";
import { springPopup } from "@ordreth/hollow/combobox/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "basic",
      title: "Type, then pick",
      text: "The list narrows as you type, without minding case or accents. autoHighlight lets Enter take the first match.",
      Demo: Basic,
      source: published(basicSource),
    },
    {
      id: "multiple",
      title: "Several at once",
      text: "With multiple, the value is an array, and each choice becomes a chip that can be removed.",
      Demo: Multiple,
      source: published(multipleSource),
    },
    {
      id: "popup",
      title: "Search inside the popup",
      text: "A trigger that looks like a select, with the input in the popup. Name both, and the popup.",
      Demo: Country,
      source: published(popupSource),
    },
    {
      id: "grouped",
      title: "Grouped options",
      text: "Groups filter as one list, and a group with no match leaves with its label.",
      Demo: Grouped,
      source: published(groupedSource),
    },
    {
      id: "people",
      title: "Your own filter",
      text: "Values can be whole records, and filter decides what matches: here a name or a team.",
      Demo: People,
      source: published(peopleSource),
    },
    {
      id: "async",
      title: "From a server",
      text: "Turn the filter off, pass what came back as items, and let Status and Empty say what is going on.",
      Demo: Packages,
      source: published(asyncSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "Inside a Base UI field it submits by name, validates, and marks itself invalid. Try saving it empty.",
      Demo: CityForm,
      source: published(formSource),
    },
    {
      id: "long",
      title: "A long list",
      text: "Hundreds of time zones. limit renders the first matches only, so typing stays quick.",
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
    { caps: ["A–Z"], match: ["a-z"], does: "Open the list and narrow it to what you type" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Open the list, then move through the matches" },
    { caps: ["Enter"], match: ["Enter"], does: "Choose the highlighted option, or take it back" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the list; with the list closed, clear the choice" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "From the start of the text, walk the chips" },
    { caps: ["⌫", "Del"], match: ["Backspace", "Delete"], does: "Remove a chip, or the last one from an empty field" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds the value, the text and whether it is open. It is Base UI's Combobox.Root, with every prop it has.",
      props: [
        ["items", "Value[] | { value, items }[]", "What can be chosen, flat or in groups."],
        ["value, defaultValue", "Value | null", "The chosen value, controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when the choice changes."],
        ["inputValue, onInputValueChange", "string, function", "The text in the input."],
        ["multiple", "boolean", "The value becomes an array and the popup stays open."],
        ["filter", "function | null", "What matches the text; null if the list arrives already filtered."],
        ["limit", "number", "The most matches to render."],
        ["autoHighlight", "boolean", "Highlights the first match while typing."],
        ["name, required", "string, boolean", "Takes part in a form."],
        ["disabled, readOnly", "boolean", "Cannot be used, or can be looked at but not changed."],
        ["itemToStringLabel, itemToStringValue", "(value) => string", "For values that are objects."],
      ],
    },
    {
      part: "InputGroup, Input",
      text: "The box of a field and the text in it. An Input in the page is named by a <label> or aria-label.",
      props: [],
    },
    {
      part: "Trigger, Clear",
      text: "Buttons that open the list and empty the field. Give an icon-only one an aria-label.",
      props: [["icon", "ReactNode", "What it shows. Decorative."]],
    },
    {
      part: "Label, Value",
      text: "For a popup that holds its input: Label names the Trigger, Value shows what is chosen.",
      props: [["placeholder", "ReactNode", "Value's text while nothing is chosen."]],
    },
    {
      part: "Chips, Chip, ChipRemove",
      text: "What is chosen, when several can be. Value gives the list to draw them from.",
      props: [["icon", "ReactNode", "What ChipRemove shows. Decorative."]],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one. Popup props go to the popup.",
      props: [
        ["side", '"bottom" (default) | "top" | "left" | "right"', "Where it opens."],
        ["align", '"start" (default) | "center" | "end"', "How it lines up with the field."],
        ["sideOffset", "number, 4 by default", "Distance from the field."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container", "HTMLElement", "Where the portal goes."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "List, Item",
      text: "The matches. Give List a function and it is called for each one.",
      props: [
        ["value", "Value", "What choosing the item gives."],
        ["leading", "ReactNode", "Before the text. Decorative."],
        ["indicator", "ReactNode", "Shown while the item is selected."],
        ["disabled", "boolean", "Cannot be chosen."],
      ],
    },
    {
      part: "Group, GroupLabel, Collection, Separator",
      text: "A named set of items, its name, the matches inside it, and a line between sets.",
      props: [],
    },
    {
      part: "Empty, Status",
      text: "What to say when nothing matches, and while something is happening. Both are announced.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: combobox-input, combobox-popup, combobox-item, combobox-chip…"],
    ["data-popup-open", "On the input and the trigger while the list is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-selected", "On the chosen item"],
    ["data-empty", "On the popup and the list when nothing matches"],
    ["data-disabled", "On anything that cannot be used"],
    ["data-invalid", "On the field inside an invalid Base UI field"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
