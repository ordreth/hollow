import { Toolbar } from "../../toolbar";
import "../../toolbar/toolbar.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Typesetter from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Archive from "./examples/fields";
import fieldsSource from "./examples/fields.tsx?raw";
import Poster from "./examples/menus";
import menusSource from "./examples/menus.tsx?raw";
import Looms from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Easel from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <div className="toolbar-keys">
      <Toolbar.Root aria-label="Galley tools">
        <Toolbar.Button>Set</Toolbar.Button>
        <Toolbar.Button>Lock up</Toolbar.Button>
        <Toolbar.Input aria-label="Galley number" defaultValue="7" size={3} style={{ width: "4rem" }} />
        <Toolbar.Button>Pull proof</Toolbar.Button>
      </Toolbar.Root>
      <Toolbar.Root orientation="vertical" aria-label="Bindery tools">
        <Toolbar.Button>Gather</Toolbar.Button>
        <Toolbar.Button>Stitch</Toolbar.Button>
      </Toolbar.Root>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Toolbar } from "@ordreth/hollow/toolbar";
// only if you want it
import "@ordreth/hollow/toolbar/toolbar.css";`,
  Anatomy,
  Playground,
  playgroundText: "Stand it up, turn it round, take it out of use. The arrows follow.",
  examples: [
    {
      id: "basic",
      title: "Toggles in a bar",
      text: "A ToggleGroup joins the bar by being put in it: its buttons are reached with the same arrows.",
      Demo: Typesetter,
      source: published(basicSource),
    },
    {
      id: "menus",
      title: "Things that open",
      text: "A Toolbar.Button renders the trigger of a menu or a popover. A tooltip's trigger renders the button instead.",
      Demo: Poster,
      source: published(menusSource),
      wide: true,
    },
    {
      id: "fields",
      title: "Fields in the bar",
      text: "In a text field the arrows move the caret, and leave it only from either end. A link is a real link.",
      Demo: Archive,
      source: published(fieldsSource),
      wide: true,
    },
    {
      id: "vertical",
      title: "Down the side",
      text: "A vertical toolbar stacks, and takes the up and down arrows.",
      Demo: Easel,
      source: published(verticalSource),
    },
    {
      id: "states",
      title: "Out of use",
      text: "A disabled button can still be arrowed to unless it says otherwise. A group or the whole bar can be disabled.",
      Demo: Looms,
      source: published(statesSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the toolbar at one control, and out of it" },
    {
      caps: ["→", "←"],
      match: ["ArrowRight", "ArrowLeft"],
      does: "Move to the next or the one before, round the ends",
    },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "The same, in a vertical toolbar" },
    { caps: ["Space", "Enter"], match: [" ", "Enter"], does: "Press the button, or open what it opens" },
    {
      caps: ["→", "←"],
      match: ["ArrowRight", "ArrowLeft"],
      does: "In a text field: move the caret, and leave from either end",
    },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "The bar, one stop for the Tab key. It is Base UI's Toolbar.Root, with every prop it has. Give it an accessible name.",
      props: [
        ["orientation", '"horizontal" | "vertical"', "How it lays out, and which arrows move."],
        ["loopFocus", "boolean, true by default", "The arrows go from the last to the first."],
        ["disabled", "boolean", "Nothing in it can be used. Links still can."],
      ],
    },
    {
      part: "Button",
      text: "A button of the bar. With render it is also a Button or Toggle of ours, or the trigger of a menu, popover, dialog or select.",
      props: [
        ["render", "element or function", "What else it is."],
        ["disabled", "boolean", "Cannot be used. Set it here, not on what is rendered."],
        ["focusableWhenDisabled", "boolean, true by default", "Whether the arrows still stop on it when disabled."],
        ["nativeButton", "boolean", "false when render gives something else than a button."],
      ],
    },
    {
      part: "Input",
      text: "A text field of the bar. Give it a name. NumberField.Input takes it as its render.",
      props: [
        ["value, defaultValue", "as an <input>", "What it holds."],
        ["disabled", "boolean", "Cannot be used."],
        ["focusableWhenDisabled", "boolean, true by default", "Whether the arrows still stop on it when disabled."],
      ],
    },
    {
      part: "Link",
      text: "A link of the bar. It cannot be disabled.",
      props: [["href, target, …", "as an <a>", "Where it goes."]],
    },
    {
      part: "Group",
      text: "Controls that belong together. Name it with aria-label.",
      props: [["disabled", "boolean", "None of them can be used."]],
    },
    {
      part: "Separator",
      text: "A line across the bar.",
      props: [["orientation", '"horizontal" | "vertical"', "Across the toolbar's own unless you say."]],
    },
  ],
  attributes: [
    [
      "data-part",
      "Always: toolbar-root, -group, -button, -link, -input, -separator, unless a trigger renders the part",
    ],
    [
      "data-toolbar, data-toolbar-group, -button, -link, -input, -separator",
      "Always: they stay where another part takes data-part over",
    ],
    ["data-orientation", "On the parts: across the line for a Separator"],
    ["data-disabled", "On what cannot be used"],
    ["data-focusable", "On a button or field that the arrows stop on even when disabled"],
    ["--toolbar-size", "A variable on the root: the least width and height of a control"],
  ],
};
