import { ContextMenu } from "../../context-menu";
import { CheckIcon, SubmenuIcon } from "../../context-menu/icons";
import { springPopup } from "../../context-menu/motion";
import "../../context-menu/context-menu.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import PottingBench from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import SeedDrawer from "./examples/rows";
import rowsSource from "./examples/rows.tsx?raw";
import ToolShed from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Seedling from "./examples/submenu";
import submenuSource from "./examples/submenu.tsx?raw";
import GardenBed from "./examples/view";
import viewSource from "./examples/view.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="plot" role="group" aria-label="Allotment">
        Allotment
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Allotment actions" render={springPopup}>
        <ContextMenu.Item>Dig over</ContextMenu.Item>
        <ContextMenu.Item>Net the fruit</ContextMenu.Item>
        <ContextMenu.CheckboxItem indicator={<CheckIcon />}>Cloches on</ContextMenu.CheckboxItem>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger icon={<SubmenuIcon />}>Harvest</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content render={springPopup}>
            <ContextMenu.Item>Beans</ContextMenu.Item>
            <ContextMenu.Item>Plums</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { ContextMenu } from "@ordreth/hollow/context-menu";
// each of these only if you want it
import "@ordreth/hollow/context-menu/context-menu.css";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/context-menu/icons";
import { springPopup } from "@ordreth/hollow/context-menu/motion";`,
  Anatomy,
  Playground,
  playgroundText:
    "It opens where you ask for it, so there is nothing to move around: ask near an edge and it stays on the screen.",
  examples: [
    {
      id: "basic",
      title: "Actions where you are",
      text: "Right-click, press and hold, or focus the area and press Shift+F10. A shortcut: offer the same actions somewhere in sight too.",
      Demo: PottingBench,
      source: published(basicSource),
    },
    {
      id: "rows",
      title: "A menu for each row",
      text: "A Root around each row, and its menu knows which row it is. LinkItem is a real link among the actions.",
      Demo: SeedDrawer,
      source: published(rowsSource),
    },
    {
      id: "view",
      title: "A menu that draws",
      text: "Checkbox items for what is on, radio items for the one that is chosen. The menu stays open while you try them.",
      Demo: GardenBed,
      source: published(viewSource),
      wide: true,
    },
    {
      id: "submenu",
      title: "Further in",
      text: "A Submenu holds its own trigger and Content, which opens beside it. They nest.",
      Demo: Seedling,
      source: published(submenuSource),
    },
    {
      id: "states",
      title: "More than fits, or not now",
      text: "A long menu scrolls and a disabled item does nothing. A disabled menu leaves the browser's own in its place.",
      Demo: ToolShed,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Shift+F10", "Menu"], match: ["F10", "ContextMenu"], does: "On the area, open its menu" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Move through the items, around from either end" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Jump to the first or the last item" },
    { caps: ["A–Z"], match: ["a-z"], does: "Jump to the item that starts with what you type" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Do the item, or check it" },
    { caps: ["→"], match: ["ArrowRight"], does: "Open a submenu and go into it" },
    { caps: ["←"], match: ["ArrowLeft"], does: "Close the submenu and go back to its item" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the menu the focus is in, and give the focus back" },
    { caps: ["Tab"], match: ["Tab"], does: "Close the menu and go back to the area" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's ContextMenu.Root, with every prop it has. It is always modal.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["loopFocus", "boolean, true by default", "The arrows go round from either end."],
        ["disabled", "boolean", "Never opens: the browser's own menu shows."],
      ],
    },
    {
      part: "Trigger",
      text: "The area that has the menu. A div that can take the focus: give it a role and a name, or render what has them.",
      props: [
        ["render", "element or function", "The area as something else: a row, a card, a link."],
        ["tabIndex", "number, 0 by default", "-1 when something inside already takes the focus."],
      ],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one, for the menu and for a submenu. Popup props go to the popup.",
      props: [
        ["aria-label", "string", "Names the menu, which has no button to be named after."],
        ["side, align", 'at the pointer, or "inline-end" for a submenu', "Where it opens."],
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
    ["data-part", "Always: context-menu-trigger, -popup, -item, -link-item, -checkbox-item, -radio-item, …"],
    ["data-popup-open", "On the trigger, or SubmenuTrigger, while its menu is open"],
    ["data-pressed", "On the trigger while its menu is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-checked, data-unchecked", "On checkbox and radio items"],
    ["data-disabled", "On what cannot be used"],
    ["data-side, data-align", "On the popup: where it ended up"],
    ["data-nested", "On the popup of a submenu"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
