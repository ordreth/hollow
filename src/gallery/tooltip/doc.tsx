import { Anchor, LifeBuoy, Sailboat } from "lucide-react";
import { Tooltip } from "../../tooltip";
import { springPopup } from "../../tooltip/motion";
import "../../tooltip/tooltip.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Formatting from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import CopyLine from "./examples/copy";
import copySource from "./examples/copy.tsx?raw";
import Tide from "./examples/cursor";
import cursorSource from "./examples/cursor.tsx?raw";
import Player from "./examples/shared";
import sharedSource from "./examples/shared.tsx?raw";
import Shortcuts from "./examples/shortcut";
import shortcutSource from "./examples/shortcut.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

const bearings = [
  ["Port", Anchor],
  ["Starboard", Sailboat],
  ["Stern", LifeBuoy],
] as const;

function KeyboardSpecimen() {
  return (
    <div className="dock">
      {bearings.map(([name, Icon]) => (
        <Tooltip.Root key={name}>
          <Tooltip.Trigger aria-label={name}>
            <Icon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Content render={springPopup}>
            <Tooltip.Arrow />
            {name}
          </Tooltip.Content>
        </Tooltip.Root>
      ))}
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Tooltip } from "@ordreth/hollow/tooltip";
// each of these only if you want it
import "@ordreth/hollow/tooltip/tooltip.css";
import { springPopup } from "@ordreth/hollow/tooltip/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "shared",
      title: "One that travels",
      text: "Triggers joined by a handle share one tooltip, which glides from one to the next. Viewport carries the words across.",
      Demo: Player,
      source: published(sharedSource),
      wide: true,
    },
    {
      id: "basic",
      title: "A name you can see",
      text: "The button is named by aria-label, and the tooltip shows the same words. Inside a Provider, a neighbour answers at once.",
      Demo: Formatting,
      source: published(basicSource),
    },
    {
      id: "shortcut",
      title: "Words and a shortcut",
      text: "render turns the trigger into any element. The keys are on screen here and in aria-keyshortcuts for the rest.",
      Demo: Shortcuts,
      source: published(shortcutSource),
    },
    {
      id: "cursor",
      title: "Along for the ride",
      text: "trackCursorAxis keeps it above the pointer on a wide target. From the keyboard it sits at the middle.",
      Demo: Tide,
      source: published(cursorSource),
    },
    {
      id: "copy",
      title: "Stays to answer",
      text: "Controlled, and not closed by the press, so it can say what happened. The line below says it to screen readers.",
      Demo: CopyLine,
      source: published(copySource),
    },
    {
      id: "states",
      title: "Quiet, or still explaining",
      text: "Shown, turned off, and on a button that cannot be used yet. No tooltip shows on touch, so nothing needed may live only there.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Focus a trigger and its tooltip opens at once; move on and it closes" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the tooltip and keep the focus where it is" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Press the button, which closes its tooltip" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Provider",
      text: "Optional. Tooltips inside share their delays, and once one has shown, the next opens without waiting.",
      props: [
        ["delay, closeDelay", "number", "Milliseconds before they open and close."],
        ["timeout", "number, 400 by default", "How long after one closes the next still opens at once."],
      ],
    },
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's Tooltip.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["disabled", "boolean", "Never opens."],
        ["disableHoverablePopup", "boolean", "Closes when the pointer leaves the trigger, even towards the popup."],
        ["trackCursorAxis", '"none" (default) | "x" | "y" | "both"', "Follows the pointer."],
        ["handle", "Tooltip.createHandle()", "Joins triggers that are not inside Root."],
      ],
    },
    {
      part: "Trigger",
      text: "What the tooltip is about: a button, or whatever render gives. Its accessible name must say what the tooltip says.",
      props: [
        ["delay", "number, 600 by default", "Milliseconds of rest before it opens on hover."],
        ["closeDelay", "number, 0 by default", "Milliseconds before it closes."],
        ["closeOnClick", "boolean, true by default", "A press closes it."],
        ["disabled", "boolean", "No tooltip; the element itself stays usable."],
        ["handle, payload", "Handle, any", "The shared tooltip, and what to tell it."],
      ],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one. Popup props go to the popup.",
      props: [
        ["side", '"top" (default) | "bottom" | "left" | "right"', "Where it opens."],
        ["align", '"center" (default) | "start" | "end"', "How it lines up with the trigger."],
        ["sideOffset", "number, 8 by default", "Distance from the trigger."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, arrowPadding, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container, keepMounted", "HTMLElement, boolean", "Where the portal goes, and whether it stays."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Arrow",
      text: "Points at the trigger. The surface draws it; give it children to draw your own.",
      props: [],
    },
    {
      part: "Viewport",
      text: "For a shared tooltip: keeps the old words while the new arrive, and lets the popup change size between them.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: tooltip-trigger, tooltip-popup, tooltip-arrow, tooltip-viewport"],
    ["data-popup-open", "On the trigger while its tooltip is open"],
    ["data-trigger-disabled", "On the trigger of a disabled tooltip"],
    ["data-side, data-align", "On the popup and the arrow: where it ended up"],
    ["data-instant", "While it opens or closes without a transition"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
    ["data-current, data-previous", "Inside Viewport: the words arriving and the words leaving"],
  ],
};
