import { useState } from "react";
import { Button } from "../../button";
import "../../button/button.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Looks from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Subscribe from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Saving from "./examples/pending";
import pendingSource from "./examples/pending.tsx?raw";
import Signs from "./examples/signs";
import signsSource from "./examples/signs.tsx?raw";
import Sizes from "./examples/sizes";
import sizesSource from "./examples/sizes.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Triggers from "./examples/triggers";
import triggersSource from "./examples/triggers.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [echoes, setEchoes] = useState(0);
  return (
    <div className="button-box">
      <Button onClick={() => setEchoes(echoes + 1)}>Send an echo</Button>
      <Button disabled>Out of reach</Button>
      <Button disabled focusableWhenDisabled>
        Still in reach
      </Button>
      <output>Echoes: {echoes}</output>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Button } from "@ordreth/hollow/button";
// each of these only if you want it
import "@ordreth/hollow/button/button.css";
import { SpinnerIcon } from "@ordreth/hollow/button/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Dress it, size it, make it wait. The code follows.",
  examples: [
    {
      id: "basic",
      title: "Looks",
      text: "data-variant is yours to write: primary, quiet and danger are in the stylesheet, and none is the plain one.",
      Demo: Looks,
      source: published(basicSource),
    },
    {
      id: "sizes",
      title: "Sizes",
      text: "data-size small or large. The text grows with it.",
      Demo: Sizes,
      source: published(sizesSource),
    },
    {
      id: "signs",
      title: "With a sign",
      text: "One before the label, one after, or a sign alone. Signs are decoration: a button with only one needs a name.",
      Demo: Signs,
      source: published(signsSource),
    },
    {
      id: "pending",
      title: "While it works",
      text: "Disabled and still focusable, with a spinner and a live line that says what is happening.",
      Demo: Saving,
      source: published(pendingSource),
    },
    {
      id: "form",
      title: "In a form",
      text: 'It does not submit unless type says so. type="reset" clears.',
      Demo: Subscribe,
      source: published(formSource),
    },
    {
      id: "triggers",
      title: "As a trigger",
      text: "Hand it to render: the trigger or Close of another component keeps its behaviour and takes this look.",
      Demo: Triggers,
      source: published(triggersSource),
      wide: true,
    },
    {
      id: "states",
      title: "Every state",
      text: "Disabled, disabled yet focusable, another element as a button, and a link that only looks like one.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Press the button that has the focus" },
    { caps: ["Tab", "⇧ Tab"], match: ["Tab"], does: "Move on. A disabled one is skipped unless it stays focusable" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Button",
      text: "Base UI's Button with two slots. Every prop it has, and every attribute of a button, is passed on.",
      props: [
        ["leading", "ReactNode", "A sign before the label. Decorative."],
        ["icon", "ReactNode", "A sign after the label. Decorative: an icon-only button takes an aria-label."],
        ["type", '"button" | "submit" | "reset"', 'Starts as "button": nothing submits by accident.'],
        ["disabled", "boolean", "Cannot be pressed."],
        ["focusableWhenDisabled", "boolean", "Disabled, and still reached by the keyboard."],
        ["render", "element or function", "Another element in its place."],
        ["nativeButton", "boolean", "false when render gives something that is not a <button>."],
      ],
    },
  ],
  attributes: [
    ["data-button", "Always. The look hangs on it, also on a trigger or a link"],
    ["data-part", "button-root, button-leading, button-icon. As a trigger, the root has the trigger's"],
    ["data-variant", "Yours to write: primary, quiet, danger"],
    ["data-size", "Yours to write: small, large"],
    ["data-icon-only", "On a button that is only its sign"],
    ["data-disabled", "On a button that cannot be pressed"],
    ["aria-busy", "Yours to write while it works: the pointer says so"],
    ["data-spin", "On SpinnerIcon; the stylesheet turns it"],
  ],
};
