import { PreviewCard } from "../../preview-card";
import { springPopup } from "../../preview-card/motion";
import "../../preview-card/preview-card.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Passage from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Why from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Paces from "./examples/delays";
import delaysSource from "./examples/delays.tsx?raw";
import Picture from "./examples/picture";
import pictureSource from "./examples/picture.tsx?raw";
import Shelf from "./examples/shared";
import sharedSource from "./examples/shared.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <p className="card-passage">
      Tab to{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#/accordion">the folded pages</PreviewCard.Trigger>
        <PreviewCard.Content render={springPopup}>
          <PreviewCard.Arrow />
          Sections that open one under another.
        </PreviewCard.Content>
      </PreviewCard.Root>{" "}
      or{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#/switch">the light switch</PreviewCard.Trigger>
        <PreviewCard.Content render={springPopup}>
          <PreviewCard.Arrow />
          On or off, at once.
        </PreviewCard.Content>
      </PreviewCard.Root>
      , and wait a moment.
    </p>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { PreviewCard } from "@ordreth/hollow/preview-card";
// each of these only if you want it
import "@ordreth/hollow/preview-card/preview-card.css";
import { springPopup } from "@ordreth/hollow/preview-card/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "shared",
      title: "One card, many links",
      text: "Links joined by a handle share one card, which glides from one to the next. Viewport carries the content across.",
      Demo: Shelf,
      source: published(sharedSource),
      wide: true,
    },
    {
      id: "basic",
      title: "In a sentence",
      text: "Rest on the link and the card says where it leads. Nothing is in it that the page behind the link does not have.",
      Demo: Passage,
      source: published(basicSource),
    },
    {
      id: "picture",
      title: "With a picture",
      text: "The card is yours to fill. This picture is drawn in place, so nothing is asked of another host.",
      Demo: Picture,
      source: published(pictureSource),
    },
    {
      id: "delays",
      title: "Quick or patient",
      text: "delay and closeDelay sit on the Trigger. The longer closing delay gives a slow hand time to get to the card.",
      Demo: Paces,
      source: published(delaysSource),
    },
    {
      id: "controlled",
      title: "Says why",
      text: "Controlled, with the reason of each change. A tap follows the link and opens nothing.",
      Demo: Why,
      source: published(controlledSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Stop at a link and its card opens after the delay; move on and it closes" },
    { caps: ["Esc"], match: ["Escape"], does: "Close the card and keep the focus on the link" },
    { caps: ["Enter"], match: ["Enter"], does: "Follow the link, which is how a keyboard gets at what the card shows" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds whether it is open. It is Base UI's PreviewCard.Root, with every prop it has.",
      props: [
        ["open, defaultOpen", "boolean", "Controlled or not."],
        ["onOpenChange", "(open, details) => void", "Called when it opens or closes, with the reason."],
        ["onOpenChangeComplete", "(open) => void", "Called once it has finished coming or going."],
        ["handle", "PreviewCard.createHandle()", "Joins links that are not inside Root."],
        ["actionsRef", "Ref<{ close, unmount }>", "Closes it from outside."],
      ],
    },
    {
      part: "Trigger",
      text: "The link the card is about. It has to lead somewhere that has what the card shows: a touch does not open it, and a screen reader is not told of it.",
      props: [
        ["href", "string", "Where it leads."],
        ["delay", "number, 600 by default", "Milliseconds of hover or keyboard focus before it opens."],
        ["closeDelay", "number, 300 by default", "Milliseconds after the pointer leaves before it closes."],
        ["handle, payload", "Handle, any", "The shared card, and what to tell it."],
      ],
    },
    {
      part: "Content",
      text: "The portal, positioner and popup in one. Popup props go to the popup. The keyboard cannot reach into it: put nothing there that can only be pressed there.",
      props: [
        ["side", '"bottom" (default) | "top" | "left" | "right"', "Where it opens."],
        ["align", '"center" (default) | "start" | "end"', "How it lines up with the link."],
        ["sideOffset", "number, 8 by default", "Distance from the link."],
        ["collisionBoundary, collisionPadding", "Element, number", "What it has to stay inside."],
        ["alignOffset, arrowPadding, anchor, sticky, …", "as Base UI's Positioner", "The rest of the positioning."],
        ["container, keepMounted", "HTMLElement, boolean", "Where the portal goes, and whether it stays."],
        ["render", "element or function", "Replace the popup element; springPopup plugs in here."],
      ],
    },
    {
      part: "Arrow",
      text: "Points at the link. The surface draws it; give it children to draw your own.",
      props: [],
    },
    {
      part: "Viewport",
      text: "For a shared card: keeps the old content while the new arrives, and lets the card change size between them.",
      props: [],
    },
  ],
  attributes: [
    ["data-part", "Always: preview-card-trigger, -portal, -positioner, -popup, -arrow, -viewport"],
    ["data-popup-open", "On the link while its card is open"],
    ["data-open, data-closed", "On the popup"],
    ["data-side, data-align", "On the popup and the arrow: where it ended up"],
    ["data-instant", "While it opens or closes without a transition"],
    ["data-starting-style, data-ending-style", "While the popup opens and closes"],
    ["data-current, data-previous", "Inside Viewport: the content arriving and the content leaving"],
  ],
};
