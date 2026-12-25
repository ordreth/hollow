import { DropdownMenu } from "../../dropdown-menu";
import { CheckIcon, ChevronIcon, SubmenuIcon } from "../../dropdown-menu/icons";
import { springPopup } from "../../dropdown-menu/motion";
import "../../dropdown-menu/dropdown-menu.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import VoyageActions from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import HarbourOffice from "./examples/links";
import linksSource from "./examples/links.tsx?raw";
import Moorings from "./examples/rows";
import rowsSource from "./examples/rows.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import SendChart from "./examples/submenu";
import submenuSource from "./examples/submenu.tsx?raw";
import ChartView from "./examples/view";
import viewSource from "./examples/view.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger icon={<ChevronIcon />}>Helm</DropdownMenu.Trigger>
      <DropdownMenu.Content render={springPopup}>
        <DropdownMenu.Item>Come about</DropdownMenu.Item>
        <DropdownMenu.Item>Drop anchor</DropdownMenu.Item>
        <DropdownMenu.CheckboxItem indicator={<CheckIcon />}>Running lights</DropdownMenu.CheckboxItem>
        <DropdownMenu.Submenu>
          <DropdownMenu.SubmenuTrigger icon={<SubmenuIcon />}>Signals</DropdownMenu.SubmenuTrigger>
          <DropdownMenu.Content render={springPopup}>
            <DropdownMenu.Item>Mayday</DropdownMenu.Item>
            <DropdownMenu.Item>All well</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Submenu>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";
// each of these only if you want it
import "@ordreth/hollow/dropdown-menu/dropdown-menu.css";
import { CheckIcon, ChevronIcon, SubmenuIcon } from "@ordreth/hollow/dropdown-menu/icons";
import { springPopup } from "@ordreth/hollow/dropdown-menu/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "view",
      title: "A menu that draws",
      text: "Checkbox items for what is on, radio items for the one that is chosen. The menu stays open while you try them.",
      Demo: ChartView,
      source: published(viewSource),
      wide: true,
    },
    {
      id: "basic",
      title: "Actions behind a button",
      text: "An item does its work and the menu closes. leading takes a sign, and className singles out the one to think about.",
      Demo: VoyageActions,
      source: published(basicSource),
    },
    {
      id: "submenu",
      title: "Further in",
      text: "A Submenu holds its own trigger and Content, which opens beside it. They nest.",
      Demo: SendChart,
      source: published(submenuSource),
    },
    {
      id: "rows",
      title: "One menu, every row",
      text: "Triggers joined by a handle share one menu, and each tells it which row it is.",
      Demo: Moorings,
      source: published(rowsSource),
    },
    {
      id: "links",
      title: "Places to go",
      text: "LinkItem is a real link: it opens in a new tab, and render takes the link of a router.",
      Demo: HarbourOffice,
      source: published(linksSource),
    },
    {
      id: "states",
      title: "More than fits, or not now",
      text: "A long menu scrolls, a disabled item is passed over by the pointer, and a disabled menu does not open.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space", "↓"], match: ["Enter", " ", "ArrowDown"], does: "Open the menu on its first item" },
    { caps: ["↑"], match: ["ArrowUp"], does: "On the button, open the menu on its last item" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Move through the items, around from either end" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Jump to the first or the last item" },
    { caps: ["A–Z"], match: ["a-z"], does: "Jump to the item that starts with what you type" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Do the item, or check it" },
    { caps: ["→"], match: ["ArrowRight"], does: "Open a submenu and go into it" },
    { caps: ["←"], match: ["ArrowLeft"], does: "Close the submenu and go back to its item" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the menu the focus is in, and give the focus back" },
    { caps: ["Tab"], match: ["Tab"], does: "Close the menu and move on" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's Menu.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["modal", "boolean, true by default", "Whether the rest of the page is out of reach while it is open."],
        ["loopFocus", "boolean, true by default", "The arrows go round from either end."],
        ["disabled", "boolean", "Never opens."],
        ["handle", "DropdownMenu.createHandle()", "Joins triggers that are not inside Root."],
      ],
    },
    {
      part: "Trigger",
      text: "The button that opens it.",
      props: [
        ["icon", "ReactNode", "Sign that it opens. Decorative."],
        ["openOnHover", "boolean", "Also opens when the pointer rests on it."],
        ["handle, payload", "Handle, any", "The shared menu, and what to tell it."],
        ["disabled", "boolean", "Cannot be pressed."],
      ],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one, for the menu and for a submenu. Popup props go to the popup.",
      props: [
        ["side", '"bottom", or "inline-end" for a submenu', "Where it opens."],
        ["align", '"start" (default) | "center" | "end"', "How it lines up with the trigger."],
        ["sideOffset", "number, 4 by default", "Distance from the trigger."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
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
    ["data-part", "Always: dropdown-menu-trigger, -popup, -item, -link-item, -checkbox-item, -radio-item, …"],
    ["data-popup-open", "On the trigger, or SubmenuTrigger, while its menu is open"],
    ["data-highlighted", "On the item the keyboard or pointer is on"],
    ["data-checked, data-unchecked", "On checkbox and radio items"],
    ["data-disabled", "On what cannot be used"],
    ["data-side, data-align", "On the popup: where it ended up"],
    ["data-nested", "On the popup of a submenu"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
  ],
};
