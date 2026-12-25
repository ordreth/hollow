import { useState } from "react";
import { Toggle } from "../../toggle";
import "../../toggle/toggle.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Route from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Radio from "./examples/mute";
import muteSource from "./examples/mute.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [down, setDown] = useState({ chalk: false, log: false });
  const held = [down.chalk && "chalk", down.log && "log"].filter(Boolean).join(", ");
  return (
    <div className="toggle-keys">
      <Toggle pressed={down.chalk} onPressedChange={(chalk) => setDown({ ...down, chalk })}>
        Chalk marks
      </Toggle>
      <Toggle pressed={down.log} onPressedChange={(log) => setDown({ ...down, log })}>
        Rope log
      </Toggle>
      <output>Held: {held || "nothing"}.</output>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Toggle } from "@ordreth/hollow/toggle";
// only if you want it
import "@ordreth/hollow/toggle/toggle.css";`,
  Anatomy,
  Playground,
  playgroundText: "Light the beacon. Press it again, and it is out.",
  examples: [
    {
      id: "basic",
      title: "It stays down",
      text: "A button for something that is on or off right now. With a sign alone, give it a name.",
      Demo: Route,
      source: published(basicSource),
    },
    {
      id: "mute",
      title: "The name stays",
      text: "Pressed says what changed, so the name must not change with it. The sign inside may.",
      Demo: Radio,
      source: published(muteSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Up, down and out of use, on its own or inside a disabled fieldset.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the next control, or back with Shift" },
    { caps: ["Space"], match: [" "], does: "Press or release" },
    { caps: ["Enter"], match: ["Enter"], does: "Press or release, without sending a form" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Toggle",
      text: "A button that stays pressed. It is Base UI's Toggle, with every prop it has. For an on or off that is sent with a form, use Switch or Checkbox.",
      props: [
        ["pressed, defaultPressed", "boolean", "Controlled or not."],
        [
          "onPressedChange",
          "(pressed, details) => void",
          "Called when it is pressed or released. details.cancel() calls it off.",
        ],
        ["disabled", "boolean", "Cannot be used."],
        ["nativeButton", "boolean", "false when render gives something else than a button."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: toggle-root"],
    ["data-toggle", "Always: it stays where another part takes data-part over"],
    ["data-pressed", "While it is pressed"],
    ["data-disabled", "When it cannot be used. In a disabled fieldset only :disabled matches"],
    ["--toggle-size", "A variable: the least width and height"],
  ],
};
