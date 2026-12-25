import { useState } from "react";
import { Pagination } from "../../pagination";
import "../../pagination/pagination.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import SeedDrawers from "./examples/buttons";
import buttonsSource from "./examples/buttons.tsx?raw";
import Reel from "./examples/compact";
import compactSource from "./examples/compact.tsx?raw";
import Poems from "./examples/links";
import linksSource from "./examples/links.tsx?raw";
import Ends from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [slide, setSlide] = useState(2);
  return (
    <div className="pagination-keys">
      <Pagination.Root aria-label="Lantern slides">
        <Pagination.List>
          {[1, 2, 3].map((item) => (
            <Pagination.Item key={item}>
              <Pagination.Button current={item === slide} aria-label={`Slide ${item}`} onClick={() => setSlide(item)}>
                {item}
              </Pagination.Button>
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Link href="#/pagination">All slides</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Pagination, pageRange } from "@ordreth/hollow/pagination";
// only if you want them
import "@ordreth/hollow/pagination/pagination.css";
import { NextIcon, PreviousIcon } from "@ordreth/hollow/pagination/icons";`,
  Anatomy,
  Playground,
  playgroundText: "Change how many pages there are, and watch which of them make the list.",
  examples: [
    {
      id: "links",
      title: "Links, through a router",
      text: "Real addresses, so a page can be opened in a new tab. render takes your router's link.",
      Demo: Poems,
      source: published(linksSource),
      wide: true,
    },
    {
      id: "buttons",
      title: "Buttons, with state",
      text: "The page is held where you like: state here, a table's engine or a query in your app.",
      Demo: SeedDrawers,
      source: published(buttonsSource),
      wide: true,
    },
    {
      id: "compact",
      title: "Where there is no room",
      text: "Back, the place in words, and on. It fits any screen.",
      Demo: Reel,
      source: published(compactSource),
    },
    {
      id: "states",
      title: "At the ends",
      text: "A link with nowhere to go loses its address. A button keeps the focus it has.",
      Demo: Ends,
      source: published(statesSource),
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "From one control to the next: each is a stop of its own" },
    { caps: ["Enter"], match: ["Enter"], does: "Follow the link, or press the button" },
    { caps: ["Space"], match: [" "], does: "Press the button. On a link it scrolls, as on any link" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: 'The nav landmark, named "Pagination". Give a second one on the page a name of its own.',
      props: [["aria-label", 'string, "Pagination" by default', "The name of the landmark."]],
    },
    { part: "List, Item", text: "The list and its items: a screen reader counts them.", props: [] },
    {
      part: "Link",
      text: "An <a>. With render it is your router's link. Give a control that is only a sign an aria-label.",
      props: [
        ["href", "string", "Where the page is."],
        ["current", "boolean", 'The page shown: aria-current="page".'],
        [
          "disabled",
          "boolean",
          "Nowhere to go: no href, no click, and render is left out, so a router link loses the focus.",
        ],
        ["leading, icon", "ReactNode", "A sign before or after the label. Decorative."],
      ],
    },
    {
      part: "Button",
      text: "Base UI's Button, with every prop it has, for a page held in state.",
      props: [
        ["current", "boolean", 'The page shown: aria-current="page".'],
        ["disabled", "boolean", "Cannot be used."],
        ["focusableWhenDisabled", "boolean, true by default", "Whether it keeps the focus and its Tab stop."],
        ["leading, icon", "ReactNode", "A sign before or after the label. Decorative."],
      ],
    },
    {
      part: "Ellipsis",
      text: "Stands for the pages left out.",
      props: [
        ["children", 'ReactNode, "…" by default', "The sign."],
        ["aria-label", 'string, "More pages" by default', "How it is read."],
      ],
    },
    {
      part: "pageRange(page, count, siblings = 1)",
      text: 'A plain function, for a server too. The first page, the last, the current one and its siblings, with "start-ellipsis" or "end-ellipsis" where two pages or more are left out. As long on every page.',
      props: [
        ["page", "number, from 1", "The current page. Out of range, it counts as the nearest end."],
        ["count", "number", "How many pages. None gives an empty list."],
        ["siblings", "number", "Pages shown on each side of the current one."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: pagination-root, -list, -item, -link, -button, -ellipsis, -leading, -icon"],
    ["data-current", "On the link or button of the page shown"],
    ["data-disabled", "On what cannot be used"],
    ["--pagination-size", "A variable on the root: the least width and height of a control"],
  ],
};
