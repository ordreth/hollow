import { Popover } from "../../popover";
import { CloseIcon } from "../../popover/icons";
import { springPopup } from "../../popover/motion";
import "../../popover/popover.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Tides from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Rename from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Glossary from "./examples/hover";
import hoverSource from "./examples/hover.tsx?raw";
import CastOff from "./examples/modal";
import modalSource from "./examples/modal.tsx?raw";
import Logbook from "./examples/nested";
import nestedSource from "./examples/nested.tsx?raw";
import Crew from "./examples/shared";
import sharedSource from "./examples/shared.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

const field = { width: "100%", padding: "0.4rem 0.6rem", border: "1px solid var(--ui-border)" };

function KeyboardSpecimen() {
  return (
    <>
      <Popover.Root>
        <Popover.Trigger>Send a flare</Popover.Trigger>
        <Popover.Content render={springPopup}>
          <Popover.Arrow />
          <Popover.Title>Flare</Popover.Title>
          <Popover.Description>Say where you are.</Popover.Description>
          <input aria-label="Position" style={field} />
          <Popover.Close style={{ marginBlockStart: "0.5rem" }}>Fire</Popover.Close>
          <Popover.Close aria-label="Put the flare away" icon={<CloseIcon />} />
        </Popover.Content>
      </Popover.Root>
      <p>Then only the keyboard.</p>
    </>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Popover } from "@ordreth/hollow/popover";
// each of these only if you want it
import "@ordreth/hollow/popover/popover.css";
import { CloseIcon } from "@ordreth/hollow/popover/icons";
import { springPopup } from "@ordreth/hollow/popover/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "shared",
      title: "One card for the whole crew",
      text: "Triggers joined by a handle share one popover, which moves and resizes from one to the next. Viewport carries the content across.",
      Demo: Crew,
      source: published(sharedSource),
      wide: true,
    },
    {
      id: "basic",
      title: "A little more to know",
      text: "A title and a description name the popover. An Arrow points back, and a Close with only an icon takes an aria-label.",
      Demo: Tides,
      source: published(basicSource),
    },
    {
      id: "form",
      title: "A field inside",
      text: "The focus goes to the input as it opens. Saving closes it, because the example holds open.",
      Demo: Rename,
      source: published(formSource),
    },
    {
      id: "hover",
      title: "A word explained",
      text: "openOnHover opens it for a resting pointer and still for a press or Enter, so touch and keyboard get it too.",
      Demo: Glossary,
      source: published(hoverSource),
    },
    {
      id: "modal",
      title: "Answer first",
      text: "modal holds the focus and the page still, and backdrop dims what is behind.",
      Demo: CastOff,
      source: published(modalSource),
    },
    {
      id: "nested",
      title: "Inside a dialog",
      text: "It opens over the dialog, and one Escape closes one of them.",
      Demo: Logbook,
      source: published(nestedSource),
    },
    {
      id: "states",
      title: "Shut, too long, or kept",
      text: "A disabled trigger, a list that scrolls, and keepMounted for what must not be lost.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open it from the trigger, with the focus inside" },
    { caps: ["Tab"], match: ["Tab"], does: "Move through it; past its end it closes and the focus moves on" },
    { caps: ["Esc"], match: ["Escape"], does: "Close it and give the focus back to the trigger" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's Popover.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["modal", 'boolean | "trap-focus", false by default', "Holds the focus, and with true the page too."],
        ["handle", "Popover.createHandle()", "Joins triggers that are not inside Root."],
        ["actionsRef", "Ref<{ close, unmount }>", "Closes it from code."],
      ],
    },
    {
      part: "Trigger",
      text: "Opens and closes it: a button, or whatever render gives.",
      props: [
        ["openOnHover", "boolean, false by default", "Also opens for a resting pointer."],
        ["delay, closeDelay", "number, 300 and 0 by default", "Milliseconds before a hover opens and closes it."],
        ["handle, payload", "Handle, any", "The shared popover, and what to tell it."],
        ["nativeButton", "boolean, true by default", "false when render gives something that is not a button."],
      ],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one. Popup props go to the popup.",
      props: [
        ["side", '"bottom" (default) | "top" | "left" | "right"', "Where it opens."],
        ["align", '"center" (default) | "start" | "end"', "How it lines up with the trigger."],
        ["sideOffset", "number, 8 by default", "Distance from the trigger."],
        ["backdrop", "props of Backdrop", "Dims the page behind. There is none unless given."],
        ["initialFocus, finalFocus", "boolean, ref or function", "Where the focus goes on opening and closing."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, arrowPadding, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container, keepMounted", "HTMLElement, boolean", "Where the portal goes, and whether it stays."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
        ["tabIndex", "0", "For a popup that scrolls and holds nothing to focus."],
      ],
    },
    {
      part: "Arrow",
      text: "Points at the trigger. The surface draws it. A popup with an arrow does not scroll: scroll a box inside it.",
      props: [],
    },
    { part: "Title", text: "Names the popover. Without one, give Content an aria-label.", props: [] },
    { part: "Description", text: "Read out after the name.", props: [] },
    {
      part: "Close",
      text: "Closes it.",
      props: [["icon", "ReactNode", "A sign for the button. With nothing else, give it an aria-label."]],
    },
    {
      part: "Viewport",
      text: "For a shared popover: keeps the old content while the new arrives, and lets the popup change size between them.",
      props: [],
    },
  ],
  attributes: [
    [
      "data-part",
      "Always: popover-trigger, popover-portal, popover-backdrop, popover-positioner, popover-popup, popover-arrow, popover-title, popover-description, popover-close, popover-icon, popover-viewport",
    ],
    ["data-popup-open", "On the trigger while its popover is open"],
    ["data-side, data-align", "On the positioner, popup and arrow: where it ended up"],
    ["data-instant", "While it opens or closes without a transition"],
    ["data-starting-style, data-ending-style", "While the popup and the backdrop open and close"],
    ["data-current, data-previous", "Inside Viewport: the content arriving and the content leaving"],
  ],
};
