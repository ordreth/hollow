import { useState } from "react";
import { Field, Form } from "../../field";
import "../../field/field.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Newsletter from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Booking from "./examples/choices";
import choicesSource from "./examples/choices.tsx?raw";
import Billing from "./examples/fieldset";
import fieldsetSource from "./examples/fieldset.tsx?raw";
import Username from "./examples/rules";
import rulesSource from "./examples/rules.tsx?raw";
import NewTeam from "./examples/server";
import serverSource from "./examples/server.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Biography from "./examples/textarea";
import textareaSource from "./examples/textarea.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [sent, setSent] = useState("");
  return (
    <Form<{ visitor: string }> onFormSubmit={({ visitor }) => setSent(`Sent, ${visitor}.`)}>
      <Field.Root name="visitor">
        <Field.Label>Your name</Field.Label>
        <Field.Input required autoComplete="off" />
        <Field.Error match="valueMissing">Sign it first.</Field.Error>
      </Field.Root>
      <Field.Root name="message">
        <Field.Label>Your message</Field.Label>
        <Field.Textarea rows={3} />
      </Field.Root>
      <button type="submit">Send it</button>
      <output>{sent}</output>
    </Form>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Field, Fieldset, Form } from "@ordreth/hollow/field";
// only if you want it
import "@ordreth/hollow/field/field.css";`,
  Anatomy,
  Playground,
  playgroundText: "Put any control in it, choose when it is checked, and watch what the field knows.",
  examples: [
    {
      id: "basic",
      title: "A field in a form",
      text: "The label names the input, the description and the error describe it. Try sending it empty.",
      Demo: Newsletter,
      source: published(basicSource),
    },
    {
      id: "textarea",
      title: "Longer text",
      text: "Textarea is the same control on more lines, controlled or not.",
      Demo: Biography,
      source: published(textareaSource),
    },
    {
      id: "rules",
      title: "Your own rules",
      text: "validate answers with what is wrong, or with nothing. Here it is asked at every change.",
      Demo: Username,
      source: published(rulesSource),
    },
    {
      id: "server",
      title: "What the server says",
      text: "Give Form the errors by field name. Each one goes when its field is changed.",
      Demo: NewTeam,
      source: published(serverSource),
    },
    {
      id: "choices",
      title: "Select and Combobox",
      text: "They sit in a field like any control: named, described, checked and sent. Try booking nothing.",
      Demo: Booking,
      source: published(choicesSource),
    },
    {
      id: "fieldset",
      title: "A group",
      text: "A Fieldset is named by its legend, and disabling it disables every field inside.",
      Demo: Billing,
      source: published(fieldsetSource),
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
    { caps: ["Tab"], match: ["Tab"], does: "Move to the next control, or back with Shift" },
    {
      caps: ["Enter"],
      match: ["Enter"],
      does: "In an input, send the form, or go to what is wrong; in a textarea, start a line",
    },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Field.Root",
      text: "One control with what is said about it. It is Base UI's Field.Root, with every prop it has.",
      props: [
        ["name", "string", "What the value is sent as."],
        ["validate", "(value, formValues) => string | string[] | null", "Your own rule. It may be async."],
        ["validationMode", '"onSubmit" | "onBlur" | "onChange"', "When it is checked. Form sets it for all."],
        ["validationDebounceTime", "number", "Wait between checks while typing, in milliseconds."],
        ["invalid, dirty, touched", "boolean", "State decided elsewhere, by a form library for one."],
        ["disabled", "boolean", "The control cannot be used."],
        ["actionsRef", "Ref<{ validate() }>", "Checks it on demand."],
      ],
    },
    {
      part: "Field.Label, Field.Description",
      text: "The name of the control and what helps to fill it. Both work with Select and Combobox inside.",
      props: [["nativeLabel", "boolean", "false when the label renders a div, as for a Select."]],
    },
    {
      part: "Field.Input, Field.Textarea",
      text: "The native elements, with every attribute they have. render replaces the element.",
      props: [
        ["value, defaultValue", "string", "Controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when the text changes."],
      ],
    },
    {
      part: "Field.Error",
      text: "Shown when the control is invalid. With no children it says what validation or the server said.",
      props: [["match", "boolean | keyof ValidityState", "Only for that kind of problem, or always with true."]],
    },
    {
      part: "Field.Validity",
      text: "A function of the value, the errors and the ValidityState, to draw what you like.",
      props: [["children", "(validity) => ReactNode", "Required."]],
    },
    {
      part: "Field.Item",
      text: "One choice of a group, with a label and a description of its own.",
      props: [["disabled", "boolean", "This choice cannot be used."]],
    },
    {
      part: "Fieldset.Root, Fieldset.Legend",
      text: "A group of fields and its name.",
      props: [["disabled", "boolean", "On Root: disables everything inside."]],
    },
    {
      part: "Form",
      text: "A form that checks its fields before it is sent, and takes focus to the first that fails.",
      props: [
        ["onFormSubmit", "(values, details) => void", "The values by field name; the page does not reload."],
        ["errors", "Record<string, string | string[]>", "What came back from a server."],
        ["validationMode", '"onSubmit" | "onBlur" | "onChange"', "For every field that does not say."],
        ["actionsRef", "Ref<{ validate(name?) }>", "Checks one field or all on demand."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: field-root, field-label, field-input, field-error, fieldset-legend…"],
    ["data-invalid, data-valid", "On the field, its parts and its control, once it has been checked"],
    ["data-touched", "After the control has been left"],
    ["data-dirty", "While the value differs from the first one"],
    ["data-filled", "While there is a value"],
    ["data-focused", "While the control has focus"],
    ["data-disabled", "On anything that cannot be used"],
    ["data-starting-style, data-ending-style", "While an error comes and goes"],
  ],
};
