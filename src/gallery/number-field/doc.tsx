import { Field } from "../../field";
import { NumberField } from "../../number-field";
import "../../field/field.css";
import "../../number-field/number-field.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Lamps from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Party from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Price from "./examples/format";
import formatSource from "./examples/format.tsx?raw";
import Rope from "./examples/limits";
import limitsSource from "./examples/limits.tsx?raw";
import Angle from "./examples/scrub";
import scrubSource from "./examples/scrub.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <Field.Root className="number-field-specimen">
      <Field.Label>Shaft depth</Field.Label>
      <NumberField.Root defaultValue={50} min={0} max={100} locale="en-US">
        <NumberField.Group>
          <NumberField.Decrement aria-label="Shallower" />
          <NumberField.Input />
          <NumberField.Increment aria-label="Deeper" />
        </NumberField.Group>
      </NumberField.Root>
    </Field.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { NumberField } from "@ordreth/hollow/number-field";
// only if you want it
import "@ordreth/hollow/number-field/number-field.css";`,
  Anatomy,
  Playground,
  playgroundText: "Type, step or drag it, write it another country's way, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "Type it or step it",
      text: "Field names it. Hold a button and it keeps going. Each button says what it does.",
      Demo: Lamps,
      source: published(basicSource),
    },
    {
      id: "limits",
      title: "Between two ends",
      text: "min, max and step. At an end that button gives up, and snapOnStep keeps to the fives.",
      Demo: Rope,
      source: published(limitsSource),
    },
    {
      id: "format",
      title: "In your money, your way",
      text: "format and locale write it and read it back. What you get is still a plain number.",
      Demo: Price,
      source: published(formatSource),
    },
    {
      id: "scrub",
      title: "Drag the label",
      text: "A scrub area turns a sideways drag into steps, with a mouse, a pen or a finger.",
      Demo: Angle,
      source: published(scrubSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "A Field names what is sent, checks it and says what is wrong. A number goes out, not its text.",
      Demo: Party,
      source: published(formSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Empty, at an end, read only, disabled alone or by its group, and invalid.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the input, past the buttons, or back with Shift" },
    { caps: ["↑"], match: ["ArrowUp"], does: "One step more" },
    { caps: ["↓"], match: ["ArrowDown"], does: "One step less" },
    { caps: ["Shift", "↑↓"], match: ["Shift"], does: "A large step: largeStep, 10 unless said" },
    { caps: ["Alt", "↑↓"], match: ["Alt"], does: "A small step: smallStep, 0.1 unless said" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "To min or max, when they are set" },
    { caps: ["0–9"], match: ["a-z"], does: "Type the number; what cannot be part of one is refused" },
    { caps: ["Enter"], match: ["Enter"], does: "Send the form it is in" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "NumberField.Root",
      text: "Holds the number. It is Base UI's NumberField.Root, with every prop it has.",
      props: [
        ["value, defaultValue", "number | null", "The number itself, controlled or not. null is empty."],
        ["onValueChange", "(value, details) => void", "Called at every change, typing included."],
        ["onValueCommitted", "(value, details) => void", "Called on leaving the input or letting a button go."],
        ["min, max", "number", "The ends. A number typed past one is brought back."],
        ["allowOutOfRange", "boolean", "Lets a typed number stay past an end, for the form to refuse."],
        ["step", 'number | "any"', '1 unless said. With min, it is checked on sending: "any" turns that off.'],
        ["smallStep, largeStep", "number", "With Alt: 0.1. With Shift: 10."],
        ["snapOnStep", "boolean", "Stepping lands on multiples of the step."],
        ["format, locale", "Intl.NumberFormatOptions, Intl.LocalesArgument", "How it is written and read back."],
        ["allowWheelScrub", "boolean", "The wheel steps the focused input under the pointer."],
        ["name, form", "string", "What the number is sent as, and with which form."],
        ["required, disabled, readOnly", "boolean", "Needed, unusable, or only to be read."],
        ["id", "string", "Of the input, for a <label> of your own."],
      ],
    },
    {
      part: "NumberField.Group, NumberField.Input",
      text: "The box, and the text input in it. Name the input with a Field, a label or aria-label.",
      props: [],
    },
    {
      part: "NumberField.Decrement, NumberField.Increment",
      text: "Buttons that are not a tab stop: the arrow keys do their work. Held down, they repeat.",
      props: [
        ["aria-label", "string", '"Decrease" and "Increase" unless said.'],
        ["icon", "ReactNode", "The sign, decorative. MinusIcon and PlusIcon come from the icons layer."],
      ],
    },
    {
      part: "NumberField.ScrubArea",
      text: "Dragged along to change the number. Put the label in it.",
      props: [
        ["direction", '"horizontal" | "vertical"', "Which way counts; up is more."],
        ["pixelSensitivity", "number", "Pixels before the number moves: 2."],
        ["teleportDistance", "number", "How far the pointer goes before it comes round."],
      ],
    },
    {
      part: "NumberField.ScrubAreaCursor",
      text: "What stands for the pointer while it is locked. A mouse or pen only, and not in Safari.",
      props: [["icon", "ReactNode", "The sign. ScrubIcon comes from the icons layer."]],
    },
  ],
  attributes: [
    ["data-part", "Always: number-field-root, -group, -input, -decrement, -increment, -scrub-area…"],
    ["data-direction", "On the scrub area: horizontal or vertical"],
    ["data-scrubbing", "While it is dragged"],
    ["data-disabled", "On anything that cannot be used, and on the button at an end"],
    ["data-readonly, data-required", "As the Root says"],
    ["data-invalid, data-valid, data-touched, data-dirty, data-filled, data-focused", "In a Field"],
  ],
};
