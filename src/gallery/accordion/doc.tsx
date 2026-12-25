import { Accordion } from "../../accordion";
import "../../accordion/accordion.css";
import { ChevronIcon } from "../../accordion/icons";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Questions from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Route from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Lamps from "./examples/find";
import findSource from "./examples/find.tsx?raw";
import Bags from "./examples/multiple";
import multipleSource from "./examples/multiple.tsx?raw";
import Marks from "./examples/signs";
import signsSource from "./examples/signs.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

const passages = [
  { name: "North passage", text: "Dry, and long." },
  { name: "South passage", text: "Short, and wet." },
  { name: "Down the hole", text: "Not today." },
];

function KeyboardSpecimen() {
  return (
    <div className="accordion-map">
      <Accordion.Root>
        {passages.map(({ name, text }) => (
          <Accordion.Item key={name}>
            <Accordion.Header>
              <Accordion.Trigger icon={<ChevronIcon />}>{name}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>{text}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Accordion } from "@ordreth/hollow/accordion";
// only if you want them
import "@ordreth/hollow/accordion/accordion.css";
import { ChevronIcon } from "@ordreth/hollow/accordion/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Open them one at a time or all together. Take the looks off and they still open.",
  examples: [
    {
      id: "basic",
      title: "One at a time",
      text: "Opening one shuts the other. Press the open one to shut it too.",
      Demo: Questions,
      source: published(basicSource),
    },
    {
      id: "multiple",
      title: "As many as you like",
      text: "With multiple, each opens by itself. The trigger takes whatever you put in it.",
      Demo: Bags,
      source: published(multipleSource),
    },
    {
      id: "find",
      title: "Found by the browser",
      text: "With hiddenUntilFound, search this page for carbide: the panel that holds it opens.",
      Demo: Lamps,
      source: published(findSource),
    },
    {
      id: "controlled",
      title: "Held by you",
      text: "value and onValueChange keep the open ones in your state. Header takes the heading level with render.",
      Demo: Route,
      source: published(controlledSource),
    },
    {
      id: "signs",
      title: "The sign is yours",
      text: "icon takes any element, and accordion.css turns it over. A plus turns into a cross with rotate: 45deg.",
      Demo: Marks,
      source: published(signsSource),
    },
    {
      id: "states",
      title: "Out of use",
      text: "disabled shuts the door of one item, or of all of them. What was open stays open.",
      Demo: States,
      source: published(statesSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Move to the next trigger or control, or back with Shift" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open or shut the item" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Accordion.Root",
      text: "The list. It is Base UI's Accordion.Root, with every prop it has.",
      props: [
        ["value, defaultValue", "any[]", "The values of the open items, controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when an item opens or shuts."],
        ["multiple", "boolean", "Lets several be open at once."],
        ["disabled", "boolean", "No item can be opened or shut."],
        ["hiddenUntilFound", "boolean", "Shut panels stay in the page, for the browser's find."],
        ["keepMounted", "boolean", "Shut panels stay in the page, hidden."],
      ],
    },
    {
      part: "Accordion.Item",
      text: "One heading and what it opens.",
      props: [
        ["value", "any", "Tells the items apart. One is made up without it."],
        ["disabled", "boolean", "This one cannot be opened or shut."],
        ["onOpenChange", "(open, details) => void", "Called for this item only."],
      ],
    },
    {
      part: "Accordion.Header",
      text: "The heading around the trigger: an h3.",
      props: [["render", "ReactElement", "Another level: render={<h2 />}."]],
    },
    {
      part: "Accordion.Trigger",
      text: "The button that opens and shuts.",
      props: [["icon", "ReactNode", "A sign after the words. Decorative."]],
    },
    {
      part: "Accordion.Content",
      text: "What is shown. It is Base UI's Accordion.Panel around one element that holds the padding.",
      props: [["hiddenUntilFound, keepMounted", "boolean", "As on Root, for this panel."]],
    },
  ],
  attributes: [
    ["data-part", "Always: accordion-root, -item, -header, -trigger, -icon, -panel, -body"],
    ["data-open, data-closed", "On an item, its header and its panel"],
    ["data-panel-open", "On the trigger of an open item"],
    ["data-disabled", "On the parts of what cannot be opened or shut"],
    ["data-index", "On an item, its header, trigger and panel: its place in the list"],
    ["data-starting-style, data-ending-style", "While a panel opens and shuts"],
    ["--accordion-panel-height", "On a panel: the height to open to"],
  ],
};
