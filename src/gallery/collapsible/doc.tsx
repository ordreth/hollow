import { Collapsible } from "../../collapsible";
import "../../collapsible/collapsible.css";
import { ChevronIcon } from "../../collapsible/icons";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import TripLog from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Coordinates from "./examples/button";
import buttonSource from "./examples/button.tsx?raw";
import Briefing from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Glossary from "./examples/find";
import findSource from "./examples/find.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <div className="collapsible-box">
      <Collapsible.Root>
        <Collapsible.Trigger icon={<ChevronIcon />}>Lift the stone</Collapsible.Trigger>
        <Collapsible.Content>A very surprised woodlouse.</Collapsible.Content>
      </Collapsible.Root>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Collapsible } from "@ordreth/hollow/collapsible";
// only if you want them
import "@ordreth/hollow/collapsible/collapsible.css";
import { ChevronIcon } from "@ordreth/hollow/collapsible/icons";`,
  Anatomy,
  Playground,
  playgroundText: "One button, one part. Change the rules and watch what they carry.",
  examples: [
    {
      id: "basic",
      title: "More on request",
      text: "The trigger shows the rest and takes it away again. What is around them stays.",
      Demo: TripLog,
      source: published(basicSource),
    },
    {
      id: "controlled",
      title: "Held by you",
      text: "open and onOpenChange keep it in your state, so anything can shut it.",
      Demo: Briefing,
      source: published(controlledSource),
    },
    {
      id: "find",
      title: "Found by the browser",
      text: "With hiddenUntilFound, search this page for helictite: the part that holds it opens.",
      Demo: Glossary,
      source: published(findSource),
    },
    {
      id: "button",
      title: "Your own button",
      text: "render hands the trigger to a button you have. Here it is Button, which keeps its looks.",
      Demo: Coordinates,
      source: published(buttonSource),
    },
    {
      id: "states",
      title: "Out of use",
      text: "disabled keeps it as it is, shut or open.",
      Demo: States,
      source: published(statesSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the trigger and past it" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Show or hide" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Collapsible.Root",
      text: "Around the two. It is Base UI's Collapsible.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or shuts."],
        ["disabled", "boolean", "Stays as it is."],
      ],
    },
    {
      part: "Collapsible.Trigger",
      text: "The button that shows and hides.",
      props: [
        ["icon", "ReactNode", "A sign after the words. Decorative."],
        ["render", "ReactElement", "A button you already have."],
      ],
    },
    {
      part: "Collapsible.Content",
      text: "What is shown. It is Base UI's Collapsible.Panel around one element that holds the padding.",
      props: [
        ["hiddenUntilFound", "boolean", "Stays in the page when shut, for the browser's find."],
        ["keepMounted", "boolean", "Stays in the page when shut, hidden."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: collapsible-root, -trigger, -icon, -panel, -body"],
    ["data-open, data-closed", "On the panel and the root"],
    ["data-panel-open", "On the trigger while the panel is open"],
    ["data-disabled", "On the root, trigger and panel of a disabled one"],
    ["data-starting-style, data-ending-style", "While the panel opens and shuts"],
    ["--collapsible-panel-height", "On the panel: the height to open to"],
  ],
};
