import { useState } from "react";
import { Field, Form } from "../../field";
import { PasswordField } from "../../password-field";
import "../../field/field.css";
import "../../password-field/password-field.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import SignIn from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Choosing from "./examples/new";
import newSource from "./examples/new.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Twice from "./examples/together";
import togetherSource from "./examples/together.tsx?raw";
import Words from "./examples/words";
import wordsSource from "./examples/words.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [sent, setSent] = useState("");
  return (
    <Form onFormSubmit={() => setSent("The door opens.")}>
      <Field.Root name="word">
        <Field.Label>Secret word</Field.Label>
        <PasswordField.Root>
          <PasswordField.Group>
            <PasswordField.Input autoComplete="off" />
            <PasswordField.Toggle aria-label="Show the secret word" />
          </PasswordField.Group>
        </PasswordField.Root>
      </Field.Root>
      <button type="submit">Knock</button>
      <output>{sent}</output>
    </Form>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { PasswordField } from "@ordreth/hollow/password-field";
// only if you want it
import "@ordreth/hollow/password-field/password-field.css";`,
  Anatomy,
  Playground,
  playgroundText: "Type a secret, look at it, hide it again. The crystals count it and never read it.",
  examples: [
    {
      id: "basic",
      title: "Signing in",
      text: "Field names it, and a password manager knows it as the current one. Sending the form hides it.",
      Demo: SignIn,
      source: published(basicSource),
    },
    {
      id: "new",
      title: "Choosing one",
      text: "new-password asks for a fresh one. Paste works, as it does in every one of these.",
      Demo: Choosing,
      source: published(newSource),
    },
    {
      id: "together",
      title: "Two that show together",
      text: "revealed and onRevealedChange hold the answer outside, so one press reads both.",
      Demo: Twice,
      source: published(togetherSource),
    },
    {
      id: "words",
      title: "Words for signs",
      text: "icon and revealedIcon take any element. The name of the button stays the same.",
      Demo: Words,
      source: published(wordsSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Hidden, shown, disabled alone or by its group, and invalid.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the input, then to the toggle, or back with Shift" },
    { caps: ["Enter"], match: ["Enter"], does: "In the input, send the form, which hides the password" },
    { caps: ["Space", "Enter"], match: [" ", "Enter"], does: "On the toggle, show or hide the password" },
    { caps: ["Ctrl", "V"], match: ["Control", "Meta"], does: "Paste, which is never blocked" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "PasswordField.Root",
      text: "Holds whether the password shows. It is Base UI's, still a preview there, and renders no element.",
      props: [
        ["revealed, defaultRevealed", "boolean", "Whether it can be read, controlled or not. Hidden unless said."],
        [
          "onRevealedChange",
          "(revealed, details) => void",
          "Called by the toggle, and when its form is sent or reset. details.cancel() stops it.",
        ],
        ["disabled", "boolean", "Neither the input nor the toggle can be used."],
        ["id", "string", "Of the input, for a <label> of your own."],
      ],
    },
    {
      part: "PasswordField.Group",
      text: "The box around the input and the toggle.",
      props: [],
    },
    {
      part: "PasswordField.Input",
      text: "The input. Name it with a Field, a label or aria-label. It takes what an input takes, but type.",
      props: [
        ["autoComplete", "string", '"current-password" unless said; "new-password" to choose one. "off" while shown.'],
        ["value, defaultValue", "string", "Left uncontrolled, the password is not written into the markup."],
        ["onValueChange", "(value, details) => void", "Called at every change, pasting included."],
        ["name, required, minLength", "as an input's", "A Field gives the name and says what is wrong."],
      ],
    },
    {
      part: "PasswordField.Toggle",
      text: "Shows and hides. A pressed button: give it an aria-label that does not change.",
      props: [
        ["aria-label", "string", "Its name. It has none unless given one."],
        ["icon, revealedIcon", "ReactNode", "What it shows while hidden and while shown, decorative."],
        ["disabled", "boolean", "The toggle alone."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: password-field-group, -input, -toggle, -indicator"],
    ["data-revealed", "On each part while the password can be read"],
    ["data-disabled", "On each part that cannot be used"],
    [
      "data-invalid, data-valid, data-touched, data-dirty, data-filled, data-focused",
      "On the group and input, in a Field",
    ],
  ],
};
