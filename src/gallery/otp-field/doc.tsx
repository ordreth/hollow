import { Field } from "../../field";
import { OTPField } from "../../otp-field";
import "../../field/field.css";
import "../../otp-field/otp-field.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Lamp from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Gate from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Vault from "./examples/groups";
import groupsSource from "./examples/groups.tsx?raw";
import Pin from "./examples/mask";
import maskSource from "./examples/mask.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <Field.Root className="otp-field-specimen">
      <Field.Label>Tunnel code</Field.Label>
      <OTPField.Root length={6} defaultValue="4815" autoComplete="off">
        <OTPField.Input />
        {[2, 3, 4, 5, 6].map((place) => (
          <OTPField.Input key={place} aria-label={`Tunnel code, character ${place} of 6`} />
        ))}
      </OTPField.Root>
    </Field.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { OTPField } from "@ordreth/hollow/otp-field";
// only if you want it
import "@ordreth/hollow/otp-field/otp-field.css";`,
  Anatomy,
  Playground,
  playgroundText: "Type or paste a code, change what the boxes take, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "One box per character",
      text: "Field names it. Type it, paste it whole, or let the phone fill it in from the message.",
      Demo: Lamp,
      source: published(basicSource),
    },
    {
      id: "groups",
      title: "In halves, letters too",
      text: "A Separator parts the boxes. validationType says what may go in, normalizeValue how it is written.",
      Demo: Vault,
      source: published(groupsSource),
    },
    {
      id: "mask",
      title: "Kept from view",
      text: "mask hides each character behind a dot, for a PIN typed where others can see.",
      Demo: Pin,
      source: published(maskSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "A Field names what is sent, checks it and says what is wrong. One string goes out. 000000 is refused.",
      Demo: Gate,
      source: published(formSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Empty, part filled, complete, read only, disabled alone or by its group, and invalid.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the first empty box, or out of the field: one stop, with Shift too" },
    { caps: ["0–9"], match: ["a-z"], does: "Fill the box and move to the next; what it does not take is refused" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "A box back or on, up to the first empty one" },
    { caps: ["Home", "↑"], match: ["Home", "ArrowUp"], does: "To the first box" },
    { caps: ["End", "↓"], match: ["End", "ArrowDown"], does: "To the first empty box, or the last" },
    {
      caps: ["Backspace"],
      match: ["Backspace"],
      does: "Erase this box and step back; on an empty one, the one before",
    },
    { caps: ["Delete"], match: ["Delete"], does: "Erase this box: what follows moves up" },
    { caps: ["Ctrl", "Backspace"], match: ["Control", "Meta"], does: "Erase the whole code" },
    { caps: ["Ctrl", "V"], match: ["Control", "Meta"], does: "Paste a code, from the box you are in" },
    { caps: ["Enter"], match: ["Enter"], does: "Send the form it is in" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "OTPField.Root",
      text: "Holds the code. It is Base UI's OTPField.Root, with every prop it has.",
      props: [
        ["length", "number", "Needed: how many characters, and how many Inputs you render."],
        ["value, defaultValue", "string", "The code, controlled or not. It may be shorter than length."],
        ["onValueChange", "(value, details) => void", "Called at every change."],
        ["onValueComplete", "(value, details) => void", "Called once every box is filled."],
        ["onValueInvalid", "(value, details) => void", "Called when something typed or pasted was refused."],
        ["validationType", '"numeric" | "alpha" | "alphanumeric" | "none"', '"numeric" unless said.'],
        ["normalizeValue", "(value) => string", "Rewrites the code, to capitals for one."],
        ["autoSubmit", "boolean", "Sends the form as soon as the code is complete."],
        ["mask", "boolean", "Shows dots instead of the characters."],
        ["inputMode", "string", "Which keyboard a phone shows. Follows validationType unless said."],
        ["autoComplete", "string", '"one-time-code" unless said.'],
        ["name, form", "string", "What the code is sent as, and with which form."],
        ["required, disabled, readOnly", "boolean", "Needed, unusable, or only to be read."],
        ["id", "string", "Of the first box, for a <label> of your own."],
      ],
    },
    {
      part: "OTPField.Input",
      text: "One box. Render as many as length, in the order of the code.",
      props: [["aria-label", "string", "The name of every box but the first, which the label names."]],
    },
    {
      part: "OTPField.Separator",
      text: "Stands between groups of boxes. It is Base UI's Separator; put a sign of your own in it, or none.",
      props: [["orientation", '"horizontal" | "vertical"', "What assistive technology is told."]],
    },
  ],
  attributes: [
    ["data-part", "Always: otp-field-root, -input, -separator"],
    ["data-filled", "On a box with a character, and on the root once there is any"],
    ["data-complete", "Every box is filled"],
    ["data-focused", "While one of the boxes has the focus"],
    ["data-disabled, data-readonly, data-required", "As the Root says"],
    ["data-invalid, data-valid, data-touched, data-dirty", "In a Field"],
  ],
};
