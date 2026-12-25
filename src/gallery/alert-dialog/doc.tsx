import { AlertDialog } from "../../alert-dialog";
import { CloseIcon } from "../../alert-dialog/icons";
import { springPopup } from "../../alert-dialog/motion";
import "../../alert-dialog/alert-dialog.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import DeleteProject from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Devices from "./examples/detached";
import detachedSource from "./examples/detached.tsx?raw";
import EditName from "./examples/discard";
import discardSource from "./examples/discard.tsx?raw";
import Publish from "./examples/pending";
import pendingSource from "./examples/pending.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Try the keys</AlertDialog.Trigger>
      <AlertDialog.Content render={springPopup}>
        <AlertDialog.Title>Send the postcard?</AlertDialog.Title>
        <AlertDialog.Description>Once in the box, it is gone.</AlertDialog.Description>
        <div className="alert-actions">
          <AlertDialog.Close>Hold it</AlertDialog.Close>
          <AlertDialog.Close className="alert-yes">Send it</AlertDialog.Close>
        </div>
        <AlertDialog.Close aria-label="Close without sending" icon={<CloseIcon />} />
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { AlertDialog } from "@ordreth/hollow/alert-dialog";
// each of these only if you want it
import "@ordreth/hollow/alert-dialog/alert-dialog.css";
import { CloseIcon } from "@ordreth/hollow/alert-dialog/icons";
import { springPopup } from "@ordreth/hollow/alert-dialog/motion";`,
  Anatomy,
  Playground,
  playgroundText: "It cannot be moved, or dismissed from outside. Try, then read the tape for what did close it.",
  examples: [
    {
      id: "basic",
      title: "Ask before it is gone",
      text: "The harmless answer comes first, so the focus starts on it. A press beside the box is not an answer.",
      Demo: DeleteProject,
      source: published(basicSource),
    },
    {
      id: "discard",
      title: "Over a Dialog",
      text: "Cancel the close of a Dialog and ask. The Dialog steps back, and Escape takes one at a time.",
      Demo: EditName,
      source: published(discardSource),
    },
    {
      id: "pending",
      title: "Wait for the work",
      text: "The yes keeps it open until the work is done, and every way out is refused meanwhile.",
      Demo: Publish,
      source: published(pendingSource),
    },
    {
      id: "detached",
      title: "Many triggers",
      text: "A handle joins triggers anywhere to one question, and each says what it is about.",
      Demo: Devices,
      source: published(detachedSource),
    },
    {
      id: "states",
      title: "Every state",
      text: "Disabled, without a visible title, with a cross in the corner, and with a button of your own.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Open from the trigger, or give the focused answer" },
    { caps: ["Tab", "⇧ Tab"], match: ["Tab"], does: "Move through the answers, round and round without leaving" },
    { caps: ["Esc"], match: ["Escape"], does: "Close it without a yes, and give the focus back" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's AlertDialog.Root: always modal, never dismissed from outside.",
      props: [
        ["open, defaultOpen", "boolean", "Open, controlled or not."],
        ["onOpenChange", "(open, details) => void", "details.reason says why; details.cancel() refuses."],
        ["onOpenChangeComplete", "(open) => void", "Called once the animation is over."],
        ["handle", "AlertDialogHandle", "Joins triggers that are outside the Root."],
        ["actionsRef", "RefObject", "close() and unmount() from outside."],
        ["children", "ReactNode | ({ payload }) => ReactNode", "A function gets what the trigger passed."],
      ],
    },
    {
      part: "Trigger",
      text: "The button that asks.",
      props: [
        ["handle, payload", "AlertDialogHandle, any", "For a trigger outside the Root, and what it tells the dialog."],
        ["disabled", "boolean", "Cannot be used."],
      ],
    },
    {
      part: "Content",
      text: "The portal, backdrop, viewport and popup in one. Popup props go to the popup.",
      props: [
        ["initialFocus", "boolean | ref | function", "What gets the focus; by default the first thing in it."],
        ["finalFocus", "boolean | ref | function", "Where it goes on close; by default the trigger."],
        ["backdrop", "Backdrop props | null", "The layer behind. null leaves it out."],
        ["viewport", "Viewport props", "The box around the popup, which scrolls when it does not fit."],
        ["keepMounted", "boolean", "Stays in the page while closed."],
        ["container", "HTMLElement", "Where the portal goes."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Title, Description",
      text: "The question, and what a yes does. Both are read out when it opens. Without a Title, give Content an aria-label.",
      props: [],
    },
    {
      part: "Close",
      text: "An answer: every one closes. Put the harmless one first, and act on the other with onClick.",
      props: [["icon", "ReactNode", "A sign for the button. Decorative: an icon-only one takes an aria-label."]],
    },
    {
      part: "createHandle",
      text: "AlertDialog.createHandle() makes the handle that Root and detached Triggers share.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: alert-dialog-trigger, alert-dialog-popup, alert-dialog-title, alert-dialog-close…"],
    ["data-popup-open", "On the trigger while its dialog is open"],
    ["data-open, data-closed", "On the backdrop, viewport and popup"],
    ["data-starting-style, data-ending-style", "While the dialog opens and closes"],
    ["data-nested-dialog-open", "On a popup with another dialog over it, along with --nested-dialogs"],
    ["data-nested", "On the viewport and popup of one opened from a dialog"],
    ["data-icon-only", "On a Close that is only its icon"],
    ["data-disabled", "On a button that cannot be used"],
  ],
};
