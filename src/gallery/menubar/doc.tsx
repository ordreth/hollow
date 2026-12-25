import { Menubar } from "../../menubar";
import { CheckIcon, SubmenuIcon } from "../../menubar/icons";
import { springPopup } from "../../menubar/motion";
import "../../menubar/menubar.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Darkroom from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Harbour from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import ReadingRoom from "./examples/submenu";
import submenuSource from "./examples/submenu.tsx?raw";
import PostRoom from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import Lighting from "./examples/view";
import viewSource from "./examples/view.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <Menubar.Root aria-label="Bakery">
      <Menubar.Menu>
        <Menubar.Trigger>Bread</Menubar.Trigger>
        <Menubar.Content render={springPopup}>
          <Menubar.Item>Knead</Menubar.Item>
          <Menubar.Item>Prove</Menubar.Item>
          <Menubar.CheckboxItem indicator={<CheckIcon />}>Steam on</Menubar.CheckboxItem>
          <Menubar.Submenu>
            <Menubar.SubmenuTrigger icon={<SubmenuIcon />}>Flour</Menubar.SubmenuTrigger>
            <Menubar.Content render={springPopup}>
              <Menubar.Item>Rye</Menubar.Item>
              <Menubar.Item>Spelt</Menubar.Item>
            </Menubar.Content>
          </Menubar.Submenu>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Cakes</Menubar.Trigger>
        <Menubar.Content render={springPopup}>
          <Menubar.Item>Whisk</Menubar.Item>
          <Menubar.Item>Fold in</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Pies</Menubar.Trigger>
        <Menubar.Content render={springPopup}>
          <Menubar.Item>Blind bake</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Menubar } from "@ordreth/hollow/menubar";
// each of these only if you want it
import "@ordreth/hollow/menubar/menubar.css";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/menubar/icons";
import { springPopup } from "@ordreth/hollow/menubar/motion";`,
  Anatomy,
  Playground,
  playgroundText: "Stand it up, turn it round, take layers off. Once one menu is open, point at the next.",
  examples: [
    {
      id: "basic",
      title: "The bar of an app",
      text: "One Tab stop for all of them. Open one, and pointing at or arrowing to the next opens that instead.",
      Demo: Darkroom,
      source: published(basicSource),
    },
    {
      id: "view",
      title: "Menus that draw",
      text: "Checkbox items for what is on, radio items for the one that is chosen. The menu stays open while you try them.",
      Demo: Lighting,
      source: published(viewSource),
      wide: true,
    },
    {
      id: "submenu",
      title: "Further in, and elsewhere",
      text: "A Submenu holds its own trigger and Content. LinkItem is a real link among the actions.",
      Demo: ReadingRoom,
      source: published(submenuSource),
    },
    {
      id: "vertical",
      title: "Down the side",
      text: "A vertical bar stacks its words and opens each menu beside its own.",
      Demo: PostRoom,
      source: published(verticalSource),
    },
    {
      id: "states",
      title: "Out of use",
      text: "One item, one menu, or the whole bar.",
      Demo: Harbour,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Into the bar at one menu's word, and out of it, closing what is open" },
    {
      caps: ["→", "←"],
      match: ["ArrowRight", "ArrowLeft"],
      does: "Move to the next or the one before, round the ends; with a menu open, open that one",
    },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Jump to the first or the last, in the bar or a menu" },
    { caps: ["Enter", "Space", "↓"], match: ["Enter", " ", "ArrowDown"], does: "Open the menu at its first item" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Move through the items, around from either end" },
    { caps: ["A–Z"], match: ["a-z"], does: "Jump to the item that starts with what you type" },
    { caps: ["→"], match: ["ArrowRight"], does: "On an item with a submenu, open it and go into it" },
    { caps: ["←"], match: ["ArrowLeft"], does: "In a submenu, close it and go back to its item" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the menu the focus is in, and give the focus back" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "In a vertical bar, move from word to word" },
    { caps: ["→"], match: ["ArrowRight"], does: "In a vertical bar, open the menu beside its word" },
    { caps: ["←"], match: ["ArrowLeft"], does: "In a vertical bar, go back to the word, the menu still open" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "The bar. It is Base UI's Menubar, with every prop it has. Give it an accessible name.",
      props: [
        ["orientation", '"horizontal" | "vertical"', "How it lays out, and which arrows move."],
        ["modal", "boolean, true by default", "While a menu is open, the rest of the page cannot be used."],
        ["loopFocus", "boolean, true by default", "The arrows go from the last to the first."],
        ["disabled", "boolean", "No menu can be opened."],
      ],
    },
    {
      part: "Menu",
      text: "One menu of the bar: a Trigger and a Content. It is Base UI's Menu.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["loopFocus", "boolean, true by default", "The arrows go round in the menu."],
        ["disabled", "boolean", "Never opens."],
      ],
    },
    {
      part: "Trigger",
      text: "The word in the bar.",
      props: [["disabled", "boolean", "Cannot be used."]],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one, for a menu and for a submenu. Popup props go to the popup.",
      props: [
        ["side, align", 'under the bar, or "inline-end" for a submenu or a vertical bar', "Where it opens."],
        ["sideOffset, alignOffset", "number", "Distance from there."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container, keepMounted", "HTMLElement, boolean", "Where the portal goes, and whether it stays."],
        ["finalFocus", "boolean | ref | function", "Where the focus goes when it closes."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Item",
      text: "Something to do.",
      props: [
        ["onClick", "(event) => void", "Also called for Enter and Space."],
        ["leading", "ReactNode", "Before the text. Decorative."],
        ["closeOnClick", "boolean, true by default", "Whether the menu closes."],
        ["disabled", "boolean", "Cannot be used."],
        ["label", "string", "What typing matches, when the text does not say it."],
      ],
    },
    {
      part: "LinkItem",
      text: "A link among the items.",
      props: [
        ["href, target, …", "as an <a>", "Where it goes."],
        ["leading", "ReactNode", "Before the text. Decorative."],
        ["closeOnClick", "boolean, false by default", "Whether the menu closes, for a router that keeps the page."],
      ],
    },
    {
      part: "CheckboxItem",
      text: "On or off.",
      props: [
        ["checked, defaultChecked", "boolean", "Controlled or not."],
        ["onCheckedChange", "(checked, details) => void", "Called when it changes."],
        ["indicator", "ReactNode", "Shown while it is checked."],
        ["closeOnClick", "boolean, false by default", "Whether the menu closes."],
      ],
    },
    {
      part: "RadioGroup, RadioItem",
      text: "One of a few. The group holds the value.",
      props: [
        ["value, defaultValue", "any, on RadioGroup", "Controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when another one is chosen."],
        ["value", "any, on RadioItem", "What that item stands for."],
        ["indicator", "ReactNode", "Shown on the chosen item."],
      ],
    },
    {
      part: "Submenu, SubmenuTrigger",
      text: "Submenu goes around a SubmenuTrigger and a Content.",
      props: [
        ["leading, icon", "ReactNode", "Before the text, and the sign after it."],
        ["openOnHover", "boolean, true by default", "Also opens when the pointer rests on it."],
        ["delay, closeDelay", "number", "Milliseconds before hover opens and closes it."],
      ],
    },
    {
      part: "Group, GroupLabel, Separator",
      text: "A GroupLabel names the Group or RadioGroup it is in. A Separator only draws a line.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: menubar-root, -trigger, -popup, -item, -link-item, -checkbox-item, -radio-item, …"],
    ["data-orientation", "On the bar"],
    ["data-has-submenu-open", "On the bar while one of its menus is open"],
    ["data-popup-open, data-pressed", "On the Trigger, or SubmenuTrigger, while its menu is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-checked, data-unchecked", "On checkbox and radio items"],
    ["data-disabled", "On what cannot be used"],
    ["data-side, data-align", "On the popup: where it ended up"],
    ["data-nested", "On the popup of a submenu"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
