import { useState } from "react";
import { Checkbox } from "../../checkbox";
import "../../checkbox/checkbox.css";
import { CheckIcon } from "../../checkbox/icons";
import { Field, Form } from "../../field";
import "../../field/field.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Membership from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Packing from "./examples/group";
import groupSource from "./examples/group.tsx?raw";
import Permits from "./examples/parent";
import parentSource from "./examples/parent.tsx?raw";
import Signs from "./examples/signs";
import signsSource from "./examples/signs.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

const entries = [
  { name: "trace", label: "Leave a trace" },
  { name: "friend", label: "Bring a friend" },
];

function KeyboardSpecimen() {
  const [signed, setSigned] = useState("");
  return (
    <Form<Record<string, boolean>>
      className="checkbox-log"
      onFormSubmit={(values) => {
        const ticked = entries.filter(({ name }) => values[name]).map(({ name }) => name);
        setSigned(`Signed: ${ticked.join(", ") || "nothing"}.`);
      }}
    >
      {entries.map(({ name, label }) => (
        <Field.Root key={name} name={name}>
          <Field.Label>
            <Checkbox.Root indicator={<CheckIcon />} />
            {label}
          </Field.Label>
        </Field.Root>
      ))}
      <button type="submit">Sign the log</button>
      <output>{signed}</output>
    </Form>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Checkbox } from "@ordreth/hollow/checkbox";
// only if you want them
import "@ordreth/hollow/checkbox/checkbox.css";
import { CheckIcon } from "@ordreth/hollow/checkbox/icons";`,
  Anatomy,
  Playground,
  playgroundText: "One box, a group, or a group with a parent. Change the rules and watch what they carry.",
  examples: [
    {
      id: "basic",
      title: "In a form",
      text: "Put the box inside its label. A required one has to be ticked: try joining without it.",
      Demo: Membership,
      source: published(basicSource),
    },
    {
      id: "group",
      title: "Several of one question",
      text: "A Group holds the values that are ticked, as one list. In a Field it is checked and sent as one.",
      Demo: Packing,
      source: published(groupSource),
    },
    {
      id: "parent",
      title: "One box for all of them",
      text: "A parent is ticked, empty or half ticked as its group is. It goes through all, none and your own choice.",
      Demo: Permits,
      source: published(parentSource),
    },
    {
      id: "signs",
      title: "The sign is yours",
      text: "indicator takes any element. Without one, the stylesheet draws a tick.",
      Demo: Signs,
      source: published(signsSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Ticked or not, half way, only to read, out of use and refused. A disabled Fieldset reaches its fields.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the next control, or back with Shift" },
    { caps: ["Space"], match: [" "], does: "Tick or untick" },
    { caps: ["Enter"], match: ["Enter"], does: "Send the form, without ticking" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Checkbox.Root",
      text: "The box. It is Base UI's Checkbox.Root, with every prop it has.",
      props: [
        ["checked, defaultChecked", "boolean", "Controlled or not."],
        ["onCheckedChange", "(checked, details) => void", "Called when it is ticked or unticked."],
        ["indeterminate", "boolean", "Neither: said as mixed, drawn as a dash."],
        ["indicator", "ReactNode", "The sign of a ticked box. Decorative."],
        ["name, value, uncheckedValue", "string", "What a form sends. In a group, value tells the boxes apart."],
        ["required", "boolean", "Has to be ticked for the form to be sent."],
        ["readOnly, disabled", "boolean", "Cannot be changed; cannot be used."],
        ["parent", "boolean", "Ticks and unticks the whole group."],
      ],
    },
    {
      part: "Checkbox.Group",
      text: "Boxes with one value between them. It needs a name: a Fieldset.Legend, a Field.Label or aria-label.",
      props: [
        ["value, defaultValue", "string[]", "The values of the ticked boxes."],
        ["onValueChange", "(value, details) => void", "Called with the new list."],
        ["allValues", "string[]", "Every value of the group: needed for a parent."],
        ["disabled", "boolean", "No box can be used."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: checkbox-root, checkbox-indicator, checkbox-group"],
    ["data-checkbox, data-checkbox-group", "Always: they stay where another part takes data-part over"],
    ["data-checked, data-unchecked, data-indeterminate", "On the box and its indicator"],
    ["data-disabled, data-readonly, data-required", "As the box is"],
    ["data-invalid, data-valid", "In a Field, once it has been checked"],
    ["data-touched, data-dirty, data-filled, data-focused", "In a Field, as on any control"],
    ["data-starting-style, data-ending-style", "While the indicator comes and goes"],
  ],
};
