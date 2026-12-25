import { useState } from "react";
import { Dialog } from "../../dialog";
import { CloseIcon } from "../../dialog/icons";
import { springPopup } from "../../dialog/motion";
import "../../dialog/dialog.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Archive from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import DeleteAccount from "./examples/confirm";
import confirmSource from "./examples/confirm.tsx?raw";
import Files from "./examples/detached";
import detachedSource from "./examples/detached.tsx?raw";
import NewTask from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Draft from "./examples/kept";
import keptSource from "./examples/kept.tsx?raw";
import HouseRules from "./examples/long";
import longSource from "./examples/long.tsx?raw";
import Note from "./examples/nested";
import nestedSource from "./examples/nested.tsx?raw";
import Tip from "./examples/panel";
import panelSource from "./examples/panel.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <div className="dialog-box">
      {/* the focus stays in it, and it opens here, so that the table stays in sight */}
      <Dialog.Root modal="trap-focus">
        <Dialog.Trigger>Try the keys</Dialog.Trigger>
        <Dialog.Content container={box} backdrop={null} viewport={{ className: "dialog-inline" }} render={springPopup}>
          <Dialog.Title>Send a postcard</Dialog.Title>
          <input aria-label="To whom" className="dialog-field" placeholder="To whom" />
          <div className="dialog-actions">
            <Dialog.Close>Cancel</Dialog.Close>
            <Dialog.Close>Send</Dialog.Close>
          </div>
          <Dialog.Close aria-label="Close the postcard" icon={<CloseIcon />} />
        </Dialog.Content>
      </Dialog.Root>
      <div ref={setBox} className="dialog-slot" />
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Dialog } from "@ordreth/hollow/dialog";
// each of these only if you want it
import "@ordreth/hollow/dialog/dialog.css";
import { CloseIcon } from "@ordreth/hollow/dialog/icons";
import { springPopup } from "@ordreth/hollow/dialog/motion";`,
  Anatomy,
  Playground,
  playgroundText: "Choose where it sits and how tightly it holds you. The tape says why it opened and closed.",
  examples: [
    {
      id: "basic",
      title: "Ask, then act",
      text: "A title names the dialog and a description is read after it. Escape, a press outside or a button closes.",
      Demo: Archive,
      source: published(basicSource),
    },
    {
      id: "confirm",
      title: "Wait for an answer",
      text: "A press beside it is not an answer, and the focus starts on the harmless choice.",
      Demo: DeleteAccount,
      source: published(confirmSource),
    },
    {
      id: "form",
      title: "A form inside",
      text: "Controlled, so it closes only once the form is in order. A Select opens over it and Escape closes that first.",
      Demo: NewTask,
      source: published(formSource),
    },
    {
      id: "nested",
      title: "One over another",
      text: "Cancel the close and open a second dialog. The first steps back, and Escape takes one at a time.",
      Demo: Note,
      source: published(nestedSource),
    },
    {
      id: "detached",
      title: "Many triggers",
      text: "A handle joins triggers anywhere to one dialog, and each says what it is about.",
      Demo: Files,
      source: published(detachedSource),
    },
    {
      id: "long",
      title: "Longer than the screen",
      text: "The box around the popup scrolls and the page stays. Focus goes to the first button, so put one at the top.",
      Demo: HouseRules,
      source: published(longSource),
    },
    {
      id: "panel",
      title: "Beside the page",
      text: "Not modal: the page stays usable while it is open.",
      Demo: Tip,
      source: published(panelSource),
    },
    {
      id: "kept",
      title: "Kept while closed",
      text: "keepMounted leaves it in the page, hidden, with whatever was typed into it.",
      Demo: Draft,
      source: published(keptSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Disabled, without a visible title, with nothing to press, and with a button of your own.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open from the trigger, or press the focused button" },
    { caps: ["Tab", "⇧ Tab"], match: ["Tab"], does: "Move through the dialog, round and round without leaving it" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the dialog on top, and give the focus back" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's Dialog.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Open, controlled or not."],
        ["onOpenChange", "(open, details) => void", "details.reason says why; details.cancel() refuses."],
        ["onOpenChangeComplete", "(open) => void", "Called once the animation is over."],
        ["modal", 'boolean | "trap-focus"', "true holds focus, scroll and pointer; false holds nothing."],
        ["disablePointerDismissal", "boolean", "A press outside does not close it."],
        ["handle", "DialogHandle", "Joins triggers that are outside the Root."],
        ["actionsRef", "RefObject", "close() and unmount() from outside."],
        ["children", "ReactNode | ({ payload }) => ReactNode", "A function gets what the trigger passed."],
      ],
    },
    {
      part: "Trigger",
      text: "The button that opens it.",
      props: [
        ["handle, payload", "DialogHandle, any", "For a trigger outside the Root, and what it tells the dialog."],
        ["disabled", "boolean", "Cannot be used."],
      ],
    },
    {
      part: "Content",
      text: "The portal, backdrop, viewport and popup in one. Popup props go to the popup.",
      props: [
        ["initialFocus", "boolean | ref | function", "What gets the focus; by default the first thing in it."],
        ["finalFocus", "boolean | ref | function", "Where it goes on close; by default the trigger."],
        ["backdrop", "Backdrop props | null", "The layer behind. null leaves it out, for a dialog that is not modal."],
        ["viewport", "Viewport props", "The box around the popup, which scrolls when it does not fit."],
        ["keepMounted", "boolean", "Stays in the page while closed."],
        ["container", "HTMLElement", "Where the portal goes."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Title, Description",
      text: "What the dialog is called and what it says about itself. Without a Title, give Content an aria-label.",
      props: [],
    },
    {
      part: "Close",
      text: "A button that closes. With an icon and nothing else, in the popup itself, it sits in the corner.",
      props: [["icon", "ReactNode", "A sign for the button. Decorative: an icon-only one takes an aria-label."]],
    },
    {
      part: "createHandle",
      text: "Dialog.createHandle() makes the handle that Root and detached Triggers share.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: dialog-trigger, dialog-popup, dialog-title, dialog-close…"],
    ["data-popup-open", "On the trigger while its dialog is open"],
    ["data-open, data-closed", "On the backdrop, viewport and popup"],
    ["data-starting-style, data-ending-style", "While the dialog opens and closes"],
    ["data-nested-dialog-open", "On a popup with another dialog over it, along with --nested-dialogs"],
    ["data-nested", "On the viewport and popup of a dialog opened from a dialog"],
    ["data-icon-only", "On a Close that is only its icon"],
    ["data-disabled", "On a button that cannot be used"],
  ],
};
