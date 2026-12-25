import { useState } from "react";
import { Field, Form } from "../../field";
import "../../field/field.css";
import { Switch } from "../../switch";
import "../../switch/switch.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import BaseCamp from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Descent from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Signs from "./examples/signs";
import signsSource from "./examples/signs.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

const valves = [
  { name: "intake", label: "Intake valve" },
  { name: "drain", label: "Drain valve" },
];

function KeyboardSpecimen() {
  const [sent, setSent] = useState("");
  return (
    <Form<Record<string, boolean>>
      className="switch-log"
      onFormSubmit={(values) => {
        const open = valves.filter(({ name }) => values[name]).map(({ name }) => name);
        setSent(`Open: ${open.join(", ") || "none"}.`);
      }}
    >
      {valves.map(({ name, label }) => (
        <Field.Root key={name} name={name}>
          <Field.Label>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            {label}
          </Field.Label>
        </Field.Root>
      ))}
      <button type="submit">Set the valves</button>
      <output>{sent}</output>
    </Form>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Switch } from "@ordreth/hollow/switch";
// only if you want them
import "@ordreth/hollow/switch/switch.css";
import { CheckIcon, CloseIcon } from "@ordreth/hollow/switch/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Light the lamp. Change the rules and watch what the switch carries.",
  examples: [
    {
      id: "basic",
      title: "It acts at once",
      text: "A switch changes something the moment it is pressed: no button to send it. The label may sit beside it.",
      Demo: BaseCamp,
      source: published(basicSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "Inside its label, the words turn it too. A required one has to be on: try going down without it.",
      Demo: Descent,
      source: published(formSource),
    },
    {
      id: "signs",
      title: "The knob is yours",
      text: "Thumb takes any element as a sign. Two variables set the size.",
      Demo: Signs,
      source: published(signsSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "On or off, only to read, out of use and refused. A disabled Fieldset reaches its fields.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the next control, or back with Shift" },
    { caps: ["Space"], match: [" "], does: "Turn on or off" },
    { caps: ["Enter"], match: ["Enter"], does: "Turn on or off, without sending the form" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Switch.Root",
      text: "The track. It is Base UI's Switch.Root, with every prop it has. Name it with a label or aria-label.",
      props: [
        ["checked, defaultChecked", "boolean", "Controlled or not."],
        ["onCheckedChange", "(checked, details) => void", "Called when it is turned."],
        ["name, value, uncheckedValue", "string", "What a native form sends when it is on, and when it is off."],
        ["required", "boolean", "Has to be on for the form to be sent."],
        ["readOnly, disabled", "boolean", "Cannot be changed; cannot be used."],
      ],
    },
    {
      part: "Switch.Thumb",
      text: "The knob that moves. Its children are a sign on it: decorative, never the only way to tell the state.",
      props: [["children", "ReactNode", "An icon, or nothing."]],
    },
  ],
  attributes: [
    ["data-part", "Always: switch-root, switch-thumb"],
    ["data-switch", "Always on the root: it stays where another part takes data-part over"],
    ["data-checked, data-unchecked", "On the root and the thumb"],
    ["data-disabled, data-readonly, data-required", "As the switch is"],
    ["data-invalid, data-valid", "In a Field, once it has been checked"],
    ["data-touched, data-dirty, data-filled, data-focused", "In a Field, as on any control"],
  ],
};
