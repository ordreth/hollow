import { useState } from "react";
import { Toast, type ToastObject } from "../../toast";
import { CloseIcon } from "../../toast/icons";
import "../../toast/toast.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Draft from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Link from "./examples/outside";
import outsideSource from "./examples/outside.tsx?raw";
import Report from "./examples/promise";
import promiseSource from "./examples/promise.tsx?raw";
import Stack from "./examples/stack";
import stackSource from "./examples/stack.tsx?raw";
import Undo from "./examples/undo";
import undoSource from "./examples/undo.tsx?raw";
import Urgent from "./examples/urgent";
import urgentSource from "./examples/urgent.tsx?raw";
import { Playground } from "./Playground";

function Specimens() {
  const { add, close, toasts } = Toast.useToastManager();
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  // the same ids, so that pressing again brings back what was dismissed and doubles nothing
  const send = () => {
    for (const which of ["older", "newer"])
      add({
        id: which,
        title: `The ${which} note`,
        timeout: 0,
        actionProps: { children: `Open the ${which}`, onClick: () => close(which) },
      });
  };
  return (
    <>
      <div className="toast-try">
        <button type="button" onClick={send}>
          Try the keys
        </button>
      </div>
      <div ref={setBox} className="toast-box" />
      <Toast.Viewport aria-label="Keyboard notes" className="toast-inline" container={box}>
        {toasts.map((toast: ToastObject) => (
          <Toast.Root key={toast.id} toast={toast}>
            <Toast.Content>
              <Toast.Title />
              <Toast.Action />
              <Toast.Close aria-label={`Dismiss the ${toast.id}`} icon={<CloseIcon />} />
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </>
  );
}

function KeyboardSpecimen() {
  return (
    <Toast.Provider>
      <Specimens />
    </Toast.Provider>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Toast } from "@ordreth/hollow/toast";
// each of these only if you want it
import "@ordreth/hollow/toast/toast.css";
import { CloseIcon } from "@ordreth/hollow/toast/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Send a few and point at the stack. Swipe one away, or move the corner they arrive in.",
  examples: [
    {
      id: "basic",
      title: "Say it and leave",
      text: "Gone in five seconds. Pointing at it, focusing it or leaving the window holds the clock.",
      Demo: Draft,
      source: published(basicSource),
    },
    {
      id: "undo",
      title: "One way back",
      text: "actionProps make the button. It does not close the toast, and a repeated id refreshes it.",
      Demo: Undo,
      source: published(undoSource),
    },
    {
      id: "promise",
      title: "While it works",
      text: "One toast for loading, success and failure. It does not leave while loading.",
      Demo: Report,
      source: published(promiseSource),
    },
    {
      id: "urgent",
      title: "Cannot wait",
      text: "High priority is announced at once, and this one stays until dismissed.",
      Demo: Urgent,
      source: published(urgentSource),
    },
    {
      id: "outside",
      title: "From outside React",
      text: "A manager made in any module adds toasts. This one swipes away upwards too.",
      Demo: Link,
      source: published(outsideSource),
    },
    {
      id: "stack",
      title: "A pile of them",
      text: "Three show, stacked, and fan out under the pointer. The rest wait behind.",
      Demo: Stack,
      source: published(stackSource),
    },
  ],
  keys: [
    { caps: ["F6"], match: ["F6"], does: "Go to the toasts, and from them back to where you were" },
    { caps: ["Tab", "⇧ Tab"], match: ["Tab"], does: "Move through the toasts and their buttons, the newest first" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Press the focused button" },
    { caps: ["Esc"], match: ["Escape"], does: "Dismiss the toast that holds the focus" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Provider",
      text: "Holds the toasts and their timers. Put it around whatever adds one.",
      props: [
        ["timeout", "number", "Milliseconds before one leaves, 5000 by default. 0 never."],
        ["limit", "number", "How many show at once, 3 by default. Older ones are marked and wait."],
        ["toastManager", "ToastManager", "What createToastManager() made."],
      ],
    },
    {
      part: "Viewport",
      text: "The portal and the live region. Render it once, with a Root for every toast in it.",
      props: [
        ["aria-label", "string", "Its name, “Notifications” by default."],
        ["container", "HTMLElement", "Where the portal goes."],
      ],
    },
    {
      part: "Root",
      text: "One toast.",
      props: [
        ["toast", "ToastObject", "The one to show."],
        ["swipeDirection", '"up" | "down" | "left" | "right" | list', "Where a swipe dismisses it: down and right."],
      ],
    },
    {
      part: "Content",
      text: "Holds the rest. In a stack it says which are behind.",
      props: [],
    },
    {
      part: "Title, Description",
      text: "Show the toast's title and description, and name and describe it. Left out when there is none.",
      props: [],
    },
    {
      part: "Action",
      text: "The button of the toast's actionProps. Left out when there is nothing to show.",
      props: [],
    },
    {
      part: "Close",
      text: "A button that dismisses. With an icon and nothing else it sits in the corner.",
      props: [["icon", "ReactNode", "A sign for the button. Decorative: an icon-only one takes an aria-label."]],
    },
    {
      part: "useToastManager",
      text: "Toast.useToastManager() gives the toasts and what changes them, inside the Provider.",
      props: [
        ["add", "(options) => id", "title, description, type, priority, timeout, actionProps, onClose, data, id."],
        ["update", "(id, options) => void", "Changes one in place."],
        ["close", "(id?) => void", "Dismisses one, or all."],
        ["promise", "(promise, { loading, success, error })", "One toast that follows a promise."],
      ],
    },
    {
      part: "createToastManager",
      text: "Toast.createToastManager() makes the same methods for code outside React; give it to the Provider.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: toast-viewport, toast-root, toast-content, toast-title, toast-close…"],
    ["data-type", "On the toast and its parts: the type it was added with"],
    ["data-expanded", "While the stack is fanned out, by pointer or keyboard"],
    ["data-behind", "On the content of a toast behind the front one"],
    ["data-limited", "On a toast over the limit"],
    ["data-starting-style, data-ending-style", "While a toast arrives and leaves"],
    ["data-swiping, data-swipe-direction", "While a finger or pointer drags it, and as it leaves that way"],
    ["data-icon-only", "On a Close that is only its icon"],
    ["--toast-index, --toast-offset-y, --toast-height", "Where the toast is in the stack, for your own styles"],
    ["--ui-toast-rise, --ui-toast-gap, --ui-toast-peek", "On the viewport: which way the stack grows and how tight"],
  ],
};
