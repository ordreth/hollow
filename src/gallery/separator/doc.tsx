import { Button } from "../../button";
import "../../button/button.css";
import "../../separator/separator.css";
import "./demo.css";
import { Separator } from "../../separator";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Entrance from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Strata from "./examples/dressed";
import dressedSource from "./examples/dressed.tsx?raw";
import Kit from "./examples/groups";
import groupsSource from "./examples/groups.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <div className="separator-keys">
      <Button>Dig on</Button>
      <Separator orientation="vertical" />
      <Button>Turn back</Button>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Separator } from "@ordreth/hollow/separator";
// only if you want it
import "@ordreth/hollow/separator/separator.css";`,
  Anatomy,
  Playground,
  playgroundText: "Turn the line, and the two passages follow.",
  examples: [
    {
      id: "basic",
      title: "Lying or upright",
      text: "Across a column, or between the items of a row.",
      Demo: Entrance,
      source: published(basicSource),
    },
    {
      id: "groups",
      title: "Between groups",
      text: "It says to a screen reader what the gap says to the eye. Inside a menu, use the menu's own.",
      Demo: Kit,
      source: published(groupsSource),
    },
    {
      id: "dressed",
      title: "Dressed by the app",
      text: "It is a border: its style, width and color are yours.",
      Demo: Strata,
      source: published(dressedSource),
      wide: true,
    },
  ],
  keys: [{ caps: ["Tab"], match: ["Tab"], does: "Go from one side of the line to the other: it takes no focus" }],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Separator",
      text: "A line that a screen reader reads as a division. It is Base UI's Separator, with every prop it has. For a line that is only decoration, add aria-hidden.",
      props: [
        ["orientation", '"horizontal" | "vertical"', "The way it lies. horizontal without it."],
        ["render", "element | function", "Another element than a div, such as an <hr>."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: separator-root"],
    ["data-orientation", "horizontal or vertical"],
  ],
};
