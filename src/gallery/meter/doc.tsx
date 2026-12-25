import { useState } from "react";
import { Button } from "../../button";
import { Meter } from "../../meter";
import "../../button/button.css";
import "../../field/field.css";
import "../../slider/slider.css";
import "../../meter/meter.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Storage from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Levels from "./examples/levels";
import levelsSource from "./examples/levels.tsx?raw";
import Message from "./examples/live";
import liveSource from "./examples/live.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Units from "./examples/units";
import unitsSource from "./examples/units.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [value, setValue] = useState(50);
  return (
    <div className="meter-specimen">
      <Meter.Root value={value}>
        <Meter.Label>Reserve</Meter.Label>
        <Meter.Value />
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
      <Button onClick={() => setValue(Math.max(0, value - 10))}>Drain</Button>
      <Button onClick={() => setValue(Math.min(100, value + 10))}>Fill</Button>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Meter } from "@ordreth/hollow/meter";
// only if you want it
import "@ordreth/hollow/meter/meter.css";`,
  Anatomy,
  Playground,
  playgroundText: "Fill it, change what it measures, warn when it is high, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "How much of it",
      text: "For an amount in a known range. For a task on its way, use Progress.",
      Demo: Storage,
      source: published(basicSource),
    },
    {
      id: "units",
      title: "In its own units",
      text: "min and max set the range, and format writes the number.",
      Demo: Units,
      source: published(unitsSource),
    },
    {
      id: "levels",
      title: "When it matters",
      text: "Your own rule colours it, and says so in words.",
      Demo: Levels,
      source: published(levelsSource),
    },
    {
      id: "live",
      title: "As you type",
      text: "It follows any value you give it.",
      Demo: Message,
      source: published(liveSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Empty, full, over the range, without a label and right to left.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Passes the meter by: it is read, not operated" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Nothing on it; here, press the buttons that move it" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Meter.Root",
      text: "The gauge a screen reader reads. It is Base UI's Meter.Root, with every prop it has.",
      props: [
        ["value", "number", "How much there is."],
        ["min, max", "number", "0 and 100 unless said."],
        [
          "format, locale",
          "Intl.NumberFormatOptions, Intl.LocalesArgument",
          "How the value is written, if not as percent.",
        ],
        ["getAriaValueText", "(formatted, value) => string", "What is said instead of the number."],
        ["aria-label", "string", "Its name, when there is no Label."],
      ],
    },
    {
      part: "Meter.Label, Meter.Value",
      text: "The name, and the number as it is written. The value is hidden from screen readers, which have it already.",
      props: [["children", "(formatted, value) => ReactNode", "On Value: your own way to write it."]],
    },
    {
      part: "Meter.Track, Meter.Indicator",
      text: "The line, and the filled part of it.",
      props: [],
    },
  ],
  attributes: [["data-part", "Always: meter-root, meter-label, meter-value, meter-track, meter-indicator"]],
};
