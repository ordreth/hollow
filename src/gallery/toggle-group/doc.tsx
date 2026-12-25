import { ToggleGroup } from "../../toggle-group";
import "../../toggle-group/toggle-group.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Heading from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Survey from "./examples/keep";
import keepSource from "./examples/keep.tsx?raw";
import Layers from "./examples/multiple";
import multipleSource from "./examples/multiple.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Stops from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <div className="toggle-group-keys">
      <ToggleGroup.Root multiple aria-label="Camp work">
        {["Dig", "Haul", "Climb"].map((name) => (
          <ToggleGroup.Item key={name} value={name}>
            {name}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      <ToggleGroup.Root orientation="vertical" aria-label="Depth mark">
        {["Ten", "Fifty", "Ninety"].map((name) => (
          <ToggleGroup.Item key={name} value={name}>
            {name}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { ToggleGroup } from "@ordreth/hollow/toggle-group";
// only if you want it
import "@ordreth/hollow/toggle-group/toggle-group.css";`,
  Anatomy,
  Playground,
  playgroundText: "Dress the word. Then let only one style through at a time.",
  examples: [
    {
      id: "basic",
      title: "One at a time",
      text: "Pressing one releases the other, and pressing it again leaves none.",
      Demo: Heading,
      source: published(basicSource),
    },
    {
      id: "multiple",
      title: "Several at once",
      text: "With multiple, each one keeps its own on or off.",
      Demo: Layers,
      source: published(multipleSource),
    },
    {
      id: "keep",
      title: "Never none",
      text: "Controlled, so an empty list can be turned down. For a choice sent with a form, use RadioGroup.",
      Demo: Survey,
      source: published(keepSource),
    },
    {
      id: "vertical",
      title: "Up and down",
      text: "A vertical group stacks, and takes the up and down arrows.",
      Demo: Stops,
      source: published(verticalSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "One out of use, and a whole group out of use.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the group at one button, and out of it" },
    {
      caps: ["→", "←"],
      match: ["ArrowRight", "ArrowLeft"],
      does: "Move to the next or the one before, round the ends, pressing nothing",
    },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "The same, in a vertical group" },
    { caps: ["Home"], match: ["Home"], does: "Move to the first" },
    { caps: ["End"], match: ["End"], does: "Move to the last" },
    { caps: ["Space", "Enter"], match: [" ", "Enter"], does: "Press or release the one with focus" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "ToggleGroup.Root",
      text: "Holds the items and which are pressed, as one stop for the Tab key. It is Base UI's ToggleGroup, with every prop it has. Give it an accessible name.",
      props: [
        ["value, defaultValue", "string[]", "The values of the pressed ones, controlled or not."],
        [
          "onValueChange",
          "(value, details) => void",
          "Called when one is pressed or released. details.cancel() calls it off.",
        ],
        ["multiple", "boolean", "Several can be pressed. Off unless you say."],
        ["orientation", '"horizontal" | "vertical"', "How it lays out, and which arrows move."],
        ["loopFocus", "boolean", "The arrows go from the last to the first. On unless you say."],
        ["disabled", "boolean", "None of them can be used. Give it as well inside a disabled Fieldset (below)."],
      ],
    },
    {
      part: "ToggleGroup.Item",
      text: "A button that stays pressed. It is Base UI's Toggle, with every prop it has.",
      props: [
        ["value", "string", "Required, and not empty: how the group knows it."],
        ["onPressedChange", "(pressed, details) => void", "Called for this one, before the group's."],
        ["disabled", "boolean", "Cannot be used; the arrows pass over it."],
        ["nativeButton", "boolean", "false when render gives something else than a button."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: toggle-group-root, toggle-group-item"],
    ["data-toggle-group, data-toggle-group-item", "Always: they stay where another part takes data-part over"],
    ["data-orientation", "On the root"],
    ["data-multiple", "On the root, when several can be pressed"],
    ["data-pressed", "On a pressed item"],
    [
      "data-disabled",
      "On what cannot be used. A disabled fieldset disables the items without Base UI knowing: only :disabled matches, and aria-disabled says false",
    ],
    ["--toggle-group-size", "A variable on the root: the least width and height of an item"],
  ],
};
