import { useState } from "react";
import { Slider } from "../../slider";
import "../../field/field.css";
import "../../slider/slider.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Volume from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Depth from "./examples/commit";
import commitSource from "./examples/commit.tsx?raw";
import Expedition from "./examples/field";
import fieldSource from "./examples/field.tsx?raw";
import Price from "./examples/range";
import rangeSource from "./examples/range.tsx?raw";
import Brightness from "./examples/rtl";
import rtlSource from "./examples/rtl.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Equaliser from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [value, setValue] = useState(50);
  return (
    <Slider.Root className="slider-specimen" value={value} onValueChange={setValue}>
      <Slider.Label>Lamp</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Slider } from "@ordreth/hollow/slider";
// only if you want it
import "@ordreth/hollow/slider/slider.css";`,
  Anatomy,
  Playground,
  playgroundText: "Drag it, split it in two, stand it up or turn it around, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "One thumb",
      text: "The label names it and the value says where it is. Press anywhere on the track.",
      Demo: Volume,
      source: published(basicSource),
    },
    {
      id: "range",
      title: "A range",
      text: "Give it two numbers and two thumbs. format writes the values as money.",
      Demo: Price,
      source: published(rangeSource),
    },
    {
      id: "commit",
      title: "While it moves, and after",
      text: "Controlled: one callback follows the thumb, the other waits until you let go.",
      Demo: Depth,
      source: published(commitSource),
    },
    {
      id: "field",
      title: "In a form",
      text: "A Field names what is sent, checks it and says what is wrong. Send it as it is.",
      Demo: Expedition,
      source: published(fieldSource),
    },
    {
      id: "vertical",
      title: "Standing up",
      text: "orientation turns it, and the arrows still mean more and less.",
      Demo: Equaliser,
      source: published(verticalSource),
    },
    {
      id: "rtl",
      title: "Right to left",
      text: "It fills from the right, and Arrow Left adds.",
      Demo: Brightness,
      source: published(rtlSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "At both ends, disabled alone or by its group, and invalid.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the thumb, then on to the next one, or back with Shift" },
    { caps: ["→", "↑"], match: ["ArrowRight", "ArrowUp"], does: "One step more; right to left, ← adds instead of →" },
    { caps: ["←", "↓"], match: ["ArrowLeft", "ArrowDown"], does: "One step less" },
    {
      caps: ["Page Up", "Page Down"],
      match: ["PageUp", "PageDown"],
      does: "A large step more or less, as do the arrows with Shift",
    },
    {
      caps: ["Home", "End"],
      match: ["Home", "End"],
      does: "To the smallest or the largest; in a range, as far as the other thumb",
    },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Slider.Root",
      text: "Holds the value. It is Base UI's Slider.Root, with every prop it has.",
      props: [
        [
          "value, defaultValue",
          "number | number[]",
          "One number for one thumb, a list for a range. Controlled or not.",
        ],
        ["onValueChange", "(value, details) => void", "Called at every move."],
        ["onValueCommitted", "(value, details) => void", "Called when the thumb is let go."],
        ["min, max, step", "number", "0, 100 and 1 unless said."],
        ["largeStep", "number", "What Page Up and Shift with an arrow move: 10."],
        ["minStepsBetweenValues", "number", "Steps kept between the thumbs of a range."],
        ["thumbCollisionBehavior", '"push" | "swap" | "none"', "What a dragged thumb does at its neighbour."],
        ["thumbAlignment", '"center" | "edge" | "edge-client-only"', "Where a thumb sits at the ends."],
        ["orientation", '"horizontal" | "vertical"', "Which way it lies."],
        ["format, locale", "Intl.NumberFormatOptions, Intl.LocalesArgument", "How the values are written and said."],
        ["name, form", "string", "What the value is sent as, and with which form."],
        ["disabled", "boolean", "It cannot be used."],
      ],
    },
    {
      part: "Slider.Label, Slider.Value",
      text: "The name, which focuses the thumb when pressed, and an <output> with the values.",
      props: [["children", "(formatted, values) => ReactNode", "On Value: your own way to write them."]],
    },
    {
      part: "Slider.Control, Slider.Track, Slider.Indicator",
      text: "Where a press counts, the line, and the filled part of it.",
      props: [],
    },
    {
      part: "Slider.Thumb",
      text: "What is dragged, with a native range input inside: that is what has focus and is sent.",
      props: [
        ["index", "number", "Which value of a range it is. Needed for rendering on a server."],
        ["aria-label", "string", "A name of its own, for each thumb of a range. getAriaLabel(index) writes it."],
        ["getAriaValueText", "(formatted, value, index) => string", "What is said instead of the number."],
        ["disabled", "boolean", "This thumb cannot be moved."],
        ["inputRef", "Ref<HTMLInputElement>", "The input inside."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: slider-root, slider-label, slider-value, slider-control, slider-track, slider-thumb…"],
    ["data-orientation", "horizontal or vertical, on every part"],
    ["data-dragging", "While a thumb is held"],
    ["data-index", "On a thumb: which value it is"],
    ["data-disabled", "On anything that cannot be used"],
    ["data-invalid, data-valid, data-touched, data-dirty", "In a Field, as its other parts carry them"],
  ],
};
