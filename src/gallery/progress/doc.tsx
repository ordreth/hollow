import { useState } from "react";
import { Button } from "../../button";
import { Progress } from "../../progress";
import "../../button/button.css";
import "../../slider/slider.css";
import "../../progress/progress.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Maps from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Copying from "./examples/format";
import formatSource from "./examples/format.tsx?raw";
import Upload from "./examples/live";
import liveSource from "./examples/live.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Search from "./examples/unknown";
import unknownSource from "./examples/unknown.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [value, setValue] = useState(50);
  return (
    <div className="progress-specimen">
      <Progress.Root value={value}>
        <Progress.Label>Charge</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Button onClick={() => setValue(Math.max(0, value - 10))}>Less charge</Button>
      <Button onClick={() => setValue(Math.min(100, value + 10))}>More charge</Button>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Progress } from "@ordreth/hollow/progress";
// only if you want it
import "@ordreth/hollow/progress/progress.css";`,
  Anatomy,
  Playground,
  playgroundText: "Fill it, count in something else, or not know at all, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "How far it got",
      text: "The label names it and the value writes the share that is done.",
      Demo: Maps,
      source: published(basicSource),
    },
    {
      id: "live",
      title: "While it works",
      text: "Change the value and the bar follows. A status says when it is over.",
      Demo: Upload,
      source: published(liveSource),
    },
    {
      id: "unknown",
      title: "When nobody knows",
      text: "A value of null: a piece keeps crossing, and it is said in your words.",
      Demo: Search,
      source: published(unknownSource),
    },
    {
      id: "format",
      title: "Not only percent",
      text: "A range of its own, with a unit or with words around the number.",
      Demo: Copying,
      source: published(formatSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "At both ends, not known, without a label and right to left.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Passes the bar by: it is read, not operated" },
    {
      caps: ["Enter", "Space"],
      match: ["Enter", " "],
      does: "Nothing on the bar; here, press the buttons that move it",
    },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Progress.Root",
      text: "The bar a screen reader reads. It is Base UI's Progress.Root, with every prop it has.",
      props: [
        ["value", "number | null", "How far it got. null when that is not known."],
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
      part: "Progress.Label, Progress.Value",
      text: "The name, and the number as it is written. The value is hidden from screen readers, which have it already.",
      props: [
        [
          "children",
          "(formatted, value) => ReactNode",
          "On Value: your own way to write it. Not known: indeterminate.",
        ],
      ],
    },
    {
      part: "Progress.Track, Progress.Indicator",
      text: "The line, and the filled part of it.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: progress-root, progress-label, progress-value, progress-track, progress-indicator"],
    ["data-progressing", "On every part, short of the end"],
    ["data-complete", "On every part, once the value is the max"],
    ["data-indeterminate", "On every part, while the value is null"],
  ],
};
