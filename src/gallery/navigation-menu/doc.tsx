import { NavigationMenu } from "../../navigation-menu";
import { ChevronIcon } from "../../navigation-menu/icons";
import { springPopup } from "../../navigation-menu/motion";
import "../../navigation-menu/navigation-menu.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import SeedLibrary from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Why from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Shelves from "./examples/nested";
import nestedSource from "./examples/nested.tsx?raw";
import Sidebar from "./examples/vertical";
import verticalSource from "./examples/vertical.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <NavigationMenu.Root aria-label="Keyboard practice">
      <NavigationMenu.List>
        {["Ferries", "Trains"].map((name) => (
          <NavigationMenu.Item key={name}>
            <NavigationMenu.Trigger icon={<ChevronIcon />}>{name}</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <ul className="site-rows">
                <li>
                  <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                    {name} today
                  </NavigationMenu.Link>
                </li>
                <li>
                  <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                    {name} fares
                  </NavigationMenu.Link>
                </li>
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#/navigation-menu">Lost property</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup render={springPopup} />
    </NavigationMenu.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { NavigationMenu } from "@ordreth/hollow/navigation-menu";
// each of these only if you want it
import "@ordreth/hollow/navigation-menu/navigation-menu.css";
import { ChevronIcon } from "@ordreth/hollow/navigation-menu/icons";
import { springPopup } from "@ordreth/hollow/navigation-menu/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "basic",
      title: "A site's header",
      text: "Two panels and a plain link. One popup serves both: it glides and resizes from one to the other.",
      Demo: SeedLibrary,
      source: published(basicSource),
      wide: true,
    },
    {
      id: "vertical",
      title: "Down the side",
      text: "orientation turns the arrows; side turns the popup. A trigger can be disabled.",
      Demo: Sidebar,
      source: published(verticalSource),
    },
    {
      id: "nested",
      title: "A panel with panels",
      text: "A Root inside a Content is a submenu, with a popup of its own.",
      Demo: Shelves,
      source: published(nestedSource),
    },
    {
      id: "controlled",
      title: "Says why",
      text: "Controlled, with the reason of each change.",
      Demo: Why,
      source: published(controlledSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Go on to the next button or link, and into the open panel" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open or close the panel; on a link, follow it" },
    { caps: ["↓"], match: ["ArrowDown"], does: "Open the panel, where Tab goes into it; down the side, → does this" },
    {
      caps: ["←", "→"],
      match: ["ArrowLeft", "ArrowRight"],
      does: "Move along the list, links included, as far as its ends",
    },
    { caps: ["Esc"], match: ["Escape"], does: "Close the panel and go back to its button" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "The <nav>; give it an aria-label. It is Base UI's NavigationMenu.Root, with every prop it has.",
      props: [
        ["value, defaultValue", "string | null", "Which item is open, controlled or not."],
        ["onValueChange", "(value, details) => void", "Called when it changes, with the reason."],
        ["orientation", '"horizontal" (default) | "vertical"', "Which arrows move along the list."],
        ["delay, closeDelay", "number, 50 by default", "Milliseconds of hover before it opens and closes."],
        ["onOpenChangeComplete", "(open) => void", "Called once it has finished coming or going."],
        ["actionsRef", "Ref<{ close, unmount }>", "Closes it from outside."],
      ],
    },
    { part: "List", text: "The <ul> of items.", props: [] },
    { part: "Item", text: "One <li>.", props: [["value", "string", "Its name for value, if it is controlled."]] },
    {
      part: "Trigger",
      text: "The button of a panel.",
      props: [
        ["icon", "ReactNode", "A sign that there is a panel; decorative."],
        ["disabled", "boolean", "It neither opens nor answers."],
      ],
    },
    {
      part: "Content",
      text: "The panel of one item, shown inside Popup. It is not in the page while closed.",
      props: [["keepMounted", "boolean", "Stays in the page, hidden: the links are there on a server."]],
    },
    {
      part: "Popup",
      text: "The portal, positioner, popup and viewport in one. It goes in Root, after List. Popup props go to the popup.",
      props: [
        ["side", '"bottom" (default) | "top" | "left" | "right"', "Where it opens."],
        ["align", '"center" (default) | "start" | "end"', "How it lines up with the button."],
        ["sideOffset", "number, 8 by default", "Distance from the button."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, arrowPadding, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["backdrop", "Backdrop props", "A layer behind, which dims the page."],
        ["container, keepMounted", "HTMLElement, boolean", "Where the portal goes, and whether it stays."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    { part: "Arrow", text: "Points at the button. A child of Popup; the surface draws it.", props: [] },
    {
      part: "Link",
      text: "A link, in the list or in a panel.",
      props: [
        ["href, render", "string, element or function", "Where it leads, or your router's link."],
        ["active", "boolean", "The current page: aria-current and data-active."],
        ["closeOnClick", "boolean, false by default", "Close the panel when it is pressed."],
      ],
    },
  ],
  attributes: [
    [
      "data-part",
      "Always: navigation-menu-root, -list, -item, -trigger, -icon, -content, -link, -portal, -positioner, -popup, -viewport, -arrow, -backdrop",
    ],
    ["data-orientation", "On the root"],
    ["data-popup-open", "On the trigger and its icon while its panel is open"],
    ["data-active", "On the link of the current page"],
    ["data-open, data-closed", "On the popup and the content"],
    ["data-side, data-align", "On the popup and the arrow: where it ended up"],
    ["data-activation-direction", "On the content: left, right, up or down"],
    ["data-starting-style, data-ending-style", "While the popup and the content come and go"],
  ],
};
