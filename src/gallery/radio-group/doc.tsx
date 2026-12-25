import { Field, Fieldset } from "../../field";
import { RadioGroup } from "../../radio-group";
import "../../field/field.css";
import "../../radio-group/radio-group.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Membership from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Delivery from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Newsletter from "./examples/fieldset";
import fieldsetSource from "./examples/fieldset.tsx?raw";
import Helmet from "./examples/mark";
import markSource from "./examples/mark.tsx?raw";
import Lamp from "./examples/row";
import rowSource from "./examples/row.tsx?raw";
import Coffee from "./examples/rtl";
import rtlSource from "./examples/rtl.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <Field.Root>
      <Fieldset.Root render={<RadioGroup.Root defaultValue="Deeper" />}>
        <Fieldset.Legend>Where next</Fieldset.Legend>
        {["Higher", "Deeper", "Sideways"].map((name) => (
          <Field.Item key={name}>
            <Field.Label>
              <RadioGroup.Item value={name} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
    </Field.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { RadioGroup } from "@ordreth/hollow/radio-group";
// only if you want it
import "@ordreth/hollow/radio-group/radio-group.css";`,
  Anatomy,
  Playground,
  playgroundText: "Choose a rope. Then take the surface off, lay the choices in a row or turn them right to left.",
  examples: [
    {
      id: "basic",
      title: "In a form",
      text: "A Fieldset names the group, a Field.Item names and describes each choice. Try joining with none.",
      Demo: Membership,
      source: published(basicSource),
    },
    {
      id: "controlled",
      title: "Controlled",
      text: "value and onValueChange, when something else follows the choice.",
      Demo: Delivery,
      source: published(controlledSource),
    },
    {
      id: "row",
      title: "In a row",
      text: "Lay it out as you like: all four arrows move. Here a Field.Label names the group.",
      Demo: Lamp,
      source: published(rowSource),
    },
    {
      id: "mark",
      title: "Your own mark",
      text: "Put anything in the indicator slot in place of the dot.",
      Demo: Helmet,
      source: published(markSource),
    },
    {
      id: "fieldset",
      title: "A disabled section",
      text: "A Fieldset around the Field disables everything inside, the group with it.",
      Demo: Newsletter,
      source: published(fieldsetSource),
    },
    {
      id: "rtl",
      title: "Right to left",
      text: "With Base UI's DirectionProvider the left arrow goes on and the right one back.",
      Demo: Coffee,
      source: published(rtlSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "One choice disabled, read only, disabled and invalid, side by side.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the group, at the chosen one, and on out of it" },
    {
      caps: ["↓", "→"],
      match: ["ArrowDown", "ArrowRight"],
      does: "Move to the next and choose it, from the last to the first",
    },
    {
      caps: ["↑", "←"],
      match: ["ArrowUp", "ArrowLeft"],
      does: "Move to the one before and choose it, from the first to the last",
    },
    { caps: ["Space"], match: [" "], does: "Choose the one with focus" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "RadioGroup.Root",
      text: "The group and its choice. It is Base UI's RadioGroup, with every prop it has. A disabled Fieldset reaches it from around its Field.Root, or when the group is rendered as that Fieldset.",
      props: [
        ["value, defaultValue", "any", "The chosen value, controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when the choice changes."],
        ["name", "string", "What the value is sent as, when no Field.Root says."],
        ["required", "boolean", "A form is not sent without a choice."],
        ["readOnly", "boolean", "Focus moves, the choice stays."],
        ["disabled", "boolean", "Nothing in it can be used."],
        ["inputRef", "Ref<HTMLInputElement>", "The hidden input of the chosen one."],
      ],
    },
    {
      part: "RadioGroup.Item",
      text: "One choice. It is Base UI's Radio.Root: a span that acts as a radio, with a hidden input beside. Inside a Field, give each one a Field.Item.",
      props: [
        ["value", "any", "Required. What choosing it gives."],
        ["indicator", "ReactNode", "Your own mark in place of the dot. Decorative."],
        ["disabled, readOnly", "boolean", "This choice only."],
        ["nativeButton", "boolean", "true when render gives a button."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: radio-group-root, radio-group-item, radio-group-indicator"],
    ["data-radio-group, data-radio", "Always: they stay when a Fieldset or a Tooltip renders the part"],
    ["data-checked, data-unchecked", "On an item and its indicator"],
    ["data-disabled, data-readonly, data-required", "On what cannot be used, cannot change or has to be chosen"],
    ["data-invalid, data-valid", "Inside a Field, once it has been checked"],
    ["data-touched, data-dirty, data-filled, data-focused", "Inside a Field, as on its other parts"],
    ["data-starting-style, data-ending-style", "While the indicator comes and goes"],
  ],
};
