import { useState } from "react";
import { Autocomplete } from "../../autocomplete";
import { springPopup } from "../../autocomplete/motion";
import "../../autocomplete/autocomplete.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Dependency from "./examples/async";
import asyncSource from "./examples/async.tsx?raw";
import Tag from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Domain from "./examples/completion";
import completionSource from "./examples/completion.tsx?raw";
import RoleForm from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Ingredient from "./examples/grouped";
import groupedSource from "./examples/grouped.tsx?raw";
import Search from "./examples/search";
import searchSource from "./examples/search.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";
import { trees } from "./trees";

function KeyboardSpecimen() {
  const [sent, setSent] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(`Planted: ${new FormData(event.currentTarget).get("tree")}`);
      }}
    >
      <label htmlFor="type-here">Type here</label>
      <br />
      <Autocomplete.Root items={trees} name="tree" mode="both">
        <Autocomplete.Input id="type-here" placeholder="Name a tree" />
        <Autocomplete.Content render={springPopup}>
          <Autocomplete.List>
            {(tree: string) => (
              <Autocomplete.Item key={tree} value={tree}>
                {tree}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
      <button type="submit">Plant</button>
      <output>{sent}</output>
    </form>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Autocomplete } from "@ordreth/hollow/autocomplete";
// each of these only if you want it
import "@ordreth/hollow/autocomplete/autocomplete.css";
import { ChevronIcon, CloseIcon } from "@ordreth/hollow/autocomplete/icons";
import { springPopup } from "@ordreth/hollow/autocomplete/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "basic",
      title: "Suggest, never insist",
      text: "The list narrows as you type, and what you type stays, listed or not. With no match and nothing to say, the popup steps out of the way.",
      Demo: Tag,
      source: published(basicSource),
    },
    {
      id: "completion",
      title: "Completed in place",
      text: 'With mode="both", the suggestion under the arrows is written into the field. Enter takes it; Escape or Tab brings your own text back.',
      Demo: Domain,
      source: published(completionSource),
    },
    {
      id: "search",
      title: "A search field",
      text: "Enter sends the form with whatever is there, given a submit button. submitOnItemClick sends it on choosing a suggestion too.",
      Demo: Search,
      source: published(searchSource),
    },
    {
      id: "grouped",
      title: "Grouped suggestions",
      text: "Groups filter as one list, and Empty can say what becomes of a text that matches nothing.",
      Demo: Ingredient,
      source: published(groupedSource),
    },
    {
      id: "async",
      title: "From a server",
      text: "Turn the filter off, pass what came back as items, and let Status say that more is on its way.",
      Demo: Dependency,
      source: published(asyncSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "Inside a Base UI field it submits its text by name, validates, and marks itself invalid. Try saving it empty.",
      Demo: RoleForm,
      source: published(formSource),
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
    { caps: ["A–Z"], match: ["a-z"], does: "Open the suggestions and narrow them to what you type" },
    {
      caps: ["↓", "↑"],
      match: ["ArrowDown", "ArrowUp"],
      does: "Open the list, then move through it and back to your own text",
    },
    {
      caps: ["Enter"],
      match: ["Enter"],
      does: "Take the highlighted suggestion; with none, send the form as typed",
    },
    { caps: ["Esc"], match: ["Escape"], does: "Close the list; with the list closed, clear the text" },
    { caps: ["Tab"], match: ["Tab"], does: "Leave the field; a suggestion not taken with Enter is dropped" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds the text and whether it is open. It is Base UI's Autocomplete.Root, with every prop it has.",
      props: [
        ["items", "Value[] | { value, items }[]", "What is suggested, flat or in groups."],
        ["value, defaultValue", "string", "The text in the field, controlled or not."],
        ["onValueChange", "(text, details) => void", "Called when the text changes."],
        ["mode", '"list" (default) | "both" | "inline" | "none"', "Whether it filters, completes in place, or both."],
        ["filter", "function | null", "What matches the text; null if the list arrives already filtered."],
        ["limit", "number", "The most suggestions to render."],
        ["autoHighlight", 'boolean | "always"', "Highlights the first match while typing."],
        ["openOnInputClick", "boolean", "Opens the list on a click in the field."],
        ["submitOnItemClick", "boolean", "Choosing a suggestion sends the form."],
        ["name, required", "string, boolean", "Takes part in a form."],
        ["disabled, readOnly", "boolean", "Cannot be used, or can be looked at but not changed."],
        ["itemToStringValue", "(value) => string", "The text of a value that is an object without a label."],
      ],
    },
    {
      part: "InputGroup, Input",
      text: "The box of a field and the text in it. An Input is named by a <label> or aria-label.",
      props: [],
    },
    {
      part: "Trigger, Clear",
      text: "Buttons that open the list and empty the field. Give an icon-only one an aria-label.",
      props: [["icon", "ReactNode", "What it shows. Decorative."]],
    },
    {
      part: "Value",
      text: "The text, for drawing it elsewhere. Renders no element.",
      props: [["children", "ReactNode | (text) => ReactNode", "What to make of it."]],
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
      text: "The suggestions. Give List a function and it is called for each one.",
      props: [
        ["value", "Value", "What choosing the item writes."],
        ["leading", "ReactNode", "Before the text. Decorative."],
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
    ["data-part", "Always: autocomplete-input, autocomplete-popup, autocomplete-item…"],
    ["data-popup-open", "On the input and the trigger while the list is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-empty", "On the popup and the list when nothing matches"],
    ["data-disabled", "On anything that cannot be used"],
    ["data-invalid", "On the field inside an invalid Base UI field"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
