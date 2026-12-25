import { Tabs } from "../../tabs";
import "../../tabs/tabs.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Harbour from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Expedition from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Report from "./examples/keep";
import keepSource from "./examples/keep.tsx?raw";
import SurveyLog from "./examples/many";
import manySource from "./examples/many.tsx?raw";
import Range from "./examples/pill";
import pillSource from "./examples/pill.tsx?raw";
import Drinks from "./examples/rtl";
import rtlSource from "./examples/rtl.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Kit from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import { Playground } from "./Playground";

const passages = ["North", "East", "West"];

function KeyboardSpecimen() {
  return (
    <Tabs.Root defaultValue="North">
      <Tabs.List aria-label="Passages">
        {passages.map((name) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {passages.map((name) => (
        <Tabs.Panel key={name} value={name}>
          The {name.toLowerCase()} passage.
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Tabs } from "@ordreth/hollow/tabs";
// only if you want it
import "@ordreth/hollow/tabs/tabs.css";`,
  Anatomy,
  Playground,
  playgroundText: "Choose a chamber. Then stand the list on end, let the arrows choose, or bring more than fit.",
  examples: [
    {
      id: "basic",
      title: "Three panels",
      text: "A List of tabs, a Panel for each value and an Indicator that slides to the one in view.",
      Demo: Harbour,
      source: published(basicSource),
    },
    {
      id: "controlled",
      title: "Controlled",
      text: "value and onValueChange, when something else can change the panel too.",
      Demo: Expedition,
      source: published(controlledSource),
    },
    {
      id: "vertical",
      title: "Down the side",
      text: "orientation turns the list and the arrows. With activateOnFocus the arrows choose as they move.",
      Demo: Kit,
      source: published(verticalSource),
    },
    {
      id: "many",
      title: "More than fit",
      text: "The list scrolls sideways. Arrows, Home and End bring the tab with focus into view.",
      Demo: SurveyLog,
      source: published(manySource),
    },
    {
      id: "pill",
      title: "Your own indicator",
      text: "Base UI measures the active tab into CSS variables. Draw what you like with them.",
      Demo: Range,
      source: published(pillSource),
    },
    {
      id: "keep",
      title: "What was typed stays",
      text: "A hidden panel is removed, unless it has keepMounted.",
      Demo: Report,
      source: published(keepSource),
    },
    {
      id: "rtl",
      title: "Right to left",
      text: "With Base UI's DirectionProvider the left arrow goes on and the right one back.",
      Demo: Drinks,
      source: published(rtlSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "A disabled tab, and a list with no indicator.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the list, then on to the panel" },
    {
      caps: ["→", "←"],
      match: ["ArrowRight", "ArrowLeft"],
      does: "Move to the next or the one before, round the ends",
    },
    {
      caps: ["↓", "↑"],
      match: ["ArrowDown", "ArrowUp"],
      does: "The same, in a vertical list",
    },
    { caps: ["Home"], match: ["Home"], does: "Move to the first" },
    { caps: ["End"], match: ["End"], does: "Move to the last" },
    {
      caps: ["Enter", "Space"],
      match: ["Enter", " "],
      does: "Show the panel of the tab with focus, unless activateOnFocus already has",
    },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Tabs.Root",
      text: "The tabs, the panels and which one is in view. It is Base UI's Tabs.Root, with every prop it has.",
      props: [
        ["value, defaultValue", "any", "The tab in view, controlled or not. Without either it is the tab with 0."],
        ["onValueChange", "(value, details) => void", "Called when the tab in view changes."],
        ["orientation", '"horizontal" | "vertical"', "Which way the list and its arrows run."],
      ],
    },
    {
      part: "Tabs.List",
      text: "Holds the tabs, as one stop for the Tab key. Give it an accessible name.",
      props: [
        ["activateOnFocus", "boolean", "The arrows choose as they move. Off unless you say."],
        ["loopFocus", "boolean", "The arrows go from the last to the first. On unless you say."],
      ],
    },
    {
      part: "Tabs.Tab",
      text: "A button that shows the panel with its value.",
      props: [
        ["value", "any", "Required. Joins it to its panel."],
        ["disabled", "boolean", "It can have focus, so it can be found, but not be chosen."],
        ["nativeButton", "boolean", "false when render gives something else than a button."],
      ],
    },
    {
      part: "Tabs.Indicator",
      text: "Optional, inside the List. A decoration that knows where the active tab is. On a server's page it is hidden until the app is hydrated, and the tab marks itself. It measures again when a tab or the list changes size. If they only move, as when dir turns, give the Root a new key.",
      props: [
        [
          "renderBeforeHydration",
          "boolean",
          "Places it with an inline script before hydration. A strict policy needs the nonce of CSPProvider.",
        ],
      ],
    },
    {
      part: "Tabs.Panel",
      text: "What a tab shows.",
      props: [
        ["value", "any", "Required. The value of its tab."],
        ["keepMounted", "boolean", "Stays in the page while hidden."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: tabs-root, tabs-list, tabs-tab, tabs-indicator, tabs-panel"],
    ["data-tabs-tab", "Always on a tab: it stays when a Tooltip renders it"],
    ["data-orientation", "On every part"],
    ["data-active", "On the tab in view"],
    ["data-disabled", "On a tab that cannot be chosen"],
    ["data-activation-direction", "Which way the last choice went: left, right, up, down or none"],
    ["--active-tab-left, -top, -width, -height, -right, -bottom", "Variables on the indicator: where the tab is"],
  ],
};
