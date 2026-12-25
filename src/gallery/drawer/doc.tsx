import { useState } from "react";
import { Drawer } from "../../drawer";
import { CloseIcon } from "../../drawer/icons";
import "../../drawer/drawer.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Checkout from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Plants from "./examples/detached";
import detachedSource from "./examples/detached.tsx?raw";
import NewOrder from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Inbox from "./examples/indent";
import indentSource from "./examples/indent.tsx?raw";
import Trip from "./examples/nested";
import nestedSource from "./examples/nested.tsx?raw";
import Notes from "./examples/panel";
import panelSource from "./examples/panel.tsx?raw";
import Edges from "./examples/sides";
import sidesSource from "./examples/sides.tsx?raw";
import Stations from "./examples/snap";
import snapSource from "./examples/snap.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Shelf from "./examples/swipe";
import swipeSource from "./examples/swipe.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <div className="drawer-box">
      {/* the focus stays in it, and it opens here, so that the table stays in sight */}
      <Drawer.Root modal="trap-focus">
        <Drawer.Trigger>Try the keys</Drawer.Trigger>
        <Drawer.Content container={box} backdrop={null} viewport={{ className: "drawer-inline" }}>
          <Drawer.Title>Leave a note</Drawer.Title>
          <input aria-label="Who it is for" className="drawer-field" placeholder="Who it is for" />
          <div className="drawer-actions">
            <Drawer.Close>Cancel</Drawer.Close>
            <Drawer.Close>Leave it</Drawer.Close>
          </div>
          <Drawer.Close aria-label="Close the note" icon={<CloseIcon />} />
        </Drawer.Content>
      </Drawer.Root>
      <div ref={setBox} className="drawer-slot" />
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Drawer } from "@ordreth/hollow/drawer";
// each of these only if you want it
import "@ordreth/hollow/drawer/drawer.css";
import { CloseIcon } from "@ordreth/hollow/drawer/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Choose the edge it comes from and how tightly it holds you, then throw it back.",
  examples: [
    {
      id: "basic",
      title: "From below",
      text: "A title names the drawer and a description is read after it. A swipe, Escape, a press outside or a button closes.",
      Demo: Checkout,
      source: published(basicSource),
    },
    {
      id: "sides",
      title: "Any edge",
      text: "swipeDirection says which way puts it away, and the surface places it on that edge.",
      Demo: Edges,
      source: published(sidesSource),
    },
    {
      id: "snap",
      title: "Half way, then all of it",
      text: "Snap points are the heights it rests at. The Body scrolls between what stays put.",
      Demo: Stations,
      source: published(snapSource),
    },
    {
      id: "form",
      title: "A form in it",
      text: "Controlled, so it closes only once the form is in order. A Select opens over it and Escape closes that first.",
      Demo: NewOrder,
      source: published(formSource),
    },
    {
      id: "swipe",
      title: "Swipe it open",
      text: "Drag from the dashed edge. No keyboard can, so the button stays.",
      Demo: Shelf,
      source: published(swipeSource),
    },
    {
      id: "nested",
      title: "One over another",
      text: "A drawer opened from a drawer. The first steps back, and Escape takes one at a time.",
      Demo: Trip,
      source: published(nestedSource),
    },
    {
      id: "indent",
      title: "The page steps back",
      text: "With a Provider around them, the Indent parts hear that a drawer is open.",
      Demo: Inbox,
      source: published(indentSource),
    },
    {
      id: "panel",
      title: "Beside the page",
      text: "Not modal, and a press elsewhere leaves it open.",
      Demo: Notes,
      source: published(panelSource),
    },
    {
      id: "detached",
      title: "Many triggers",
      text: "A handle joins triggers anywhere to one drawer, and each says what it is about.",
      Demo: Plants,
      source: published(detachedSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Disabled, without a visible title, with nothing to press, kept while closed and with a button of your own.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open from the trigger, or press the focused button" },
    { caps: ["Tab", "⇧ Tab"], match: ["Tab"], does: "Move through the drawer, round and round without leaving it" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the drawer on top, and give the focus back" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's Drawer.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Open, controlled or not."],
        ["onOpenChange", "(open, details) => void", "details.reason says why; details.cancel() refuses."],
        ["onOpenChangeComplete", "(open) => void", "Called once the animation is over."],
        ["swipeDirection", '"down" | "up" | "left" | "right"', "The way that puts it away, and so the edge it is on."],
        ["snapPoints", "(number | string)[]", "Heights it rests at: parts of the screen, pixels, px or rem."],
        ["snapPoint, defaultSnapPoint", "number | string | null", "The one it rests at, controlled or not."],
        ["onSnapPointChange", "(point, details) => void", "A swipe moved it to another one."],
        ["snapToSequentialPoints", "boolean", "A fast swipe does not skip one."],
        ["modal", 'boolean | "trap-focus"', "true holds focus, scroll and pointer; false holds nothing."],
        ["disablePointerDismissal", "boolean", "A press outside does not close it."],
        ["handle", "DrawerHandle", "Joins triggers that are outside the Root."],
        ["actionsRef", "RefObject", "close() and unmount() from outside."],
        ["children", "ReactNode | ({ payload }) => ReactNode", "A function gets what the trigger passed."],
      ],
    },
    {
      part: "Trigger",
      text: "The button that opens it.",
      props: [
        ["handle, payload", "DrawerHandle, any", "For a trigger outside the Root, and what it tells the drawer."],
        ["disabled", "boolean", "Cannot be used."],
      ],
    },
    {
      part: "Content",
      text: "The portal, backdrop, viewport and popup in one. Popup props go to the popup.",
      props: [
        ["initialFocus", "boolean | ref | function", "What gets the focus; by default the drawer itself."],
        ["finalFocus", "boolean | ref | function", "Where it goes on close; by default the trigger."],
        ["backdrop", "Backdrop props | null", "The layer behind. null leaves it out, for a drawer that is not modal."],
        ["viewport", "Viewport props", "The box around the popup, which listens for the swipe."],
        ["keepMounted", "boolean", "Stays in the page while closed."],
        ["container", "HTMLElement", "Where the portal goes."],
        ["render", "element or function", "Replace the popup element."],
      ],
    },
    {
      part: "Body",
      text: "What scrolls. A mouse selects its text instead of dragging. If it has nothing to focus, give it a tabIndex and a name.",
      props: [],
    },
    {
      part: "Title, Description",
      text: "What the drawer is called and what it says about itself. Without a Title, give Content an aria-label.",
      props: [],
    },
    {
      part: "Close",
      text: "A button that closes. With an icon and nothing else, in the popup itself, it sits in the corner.",
      props: [["icon", "ReactNode", "A sign for the button. Decorative: an icon-only one takes an aria-label."]],
    },
    {
      part: "SwipeArea",
      text: "A strip that a swipe opens the drawer from. Out of reach of a keyboard: keep a Trigger too.",
      props: [
        ["disabled", "boolean", "Listens to nothing."],
        ["swipeDirection", '"down" | "up" | "left" | "right"', "The way that opens; by default against the Root's."],
      ],
    },
    {
      part: "Provider, Indent, IndentBackground",
      text: "Put the app in an Indent, inside a Provider, and it steps back while a drawer is open.",
      props: [],
    },
    {
      part: "VirtualKeyboardProvider",
      text: "Around fields in a drawer from below: keeps the focused one above a software keyboard.",
      props: [],
    },
    {
      part: "createHandle",
      text: "Drawer.createHandle() makes the handle that Root and detached Triggers share.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: drawer-trigger, drawer-popup, drawer-body, drawer-close…"],
    ["data-popup-open", "On the trigger while its drawer is open"],
    ["data-open, data-closed", "On the backdrop, viewport and popup"],
    ["data-starting-style, data-ending-style", "While the drawer opens and closes"],
    ["data-swipe-direction", "On the popup: the way that puts it away. On the swipe area: the way that opens"],
    ["data-swiping", "Under a finger or a pointer"],
    ["data-expanded", "On the popup at the snap point 1"],
    ["data-nested-drawer-open", "On a popup with another drawer over it, along with --nested-drawers"],
    ["data-nested", "On the viewport and popup of a drawer opened from a drawer"],
    ["data-active, data-inactive", "On the Indent parts"],
    ["data-icon-only", "On a Close that is only its icon"],
    ["data-disabled", "On a button or a swipe area that cannot be used"],
  ],
};
