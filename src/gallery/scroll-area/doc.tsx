import { ScrollArea } from "../../scroll-area";
import "../../scroll-area/scroll-area.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Logbook from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import TideTable from "./examples/both";
import bothSource from "./examples/both.tsx?raw";
import Fading from "./examples/fade";
import fadeSource from "./examples/fade.tsx?raw";
import Manifest from "./examples/grows";
import growsSource from "./examples/grows.tsx?raw";
import Signals from "./examples/row";
import rowSource from "./examples/row.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <ScrollArea.Root className="log-box">
      <ScrollArea.Viewport role="region" aria-label="Keyboard practice">
        <ScrollArea.Content>
          <ul className="log-lines">
            {Array.from({ length: 40 }, (_, index) => `Fathom ${index + 1}, and nothing but water`).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { ScrollArea } from "@ordreth/hollow/scroll-area";
// only if you want it
import "@ordreth/hollow/scroll-area/scroll-area.css";

// under a strict Content Security Policy: give Base UI's <style> your nonce, or leave it out
import { CSPProvider } from "@base-ui/react/csp-provider";
<CSPProvider nonce={nonce}>…</CSPProvider>
<CSPProvider disableStyleElements>…</CSPProvider>`,
  Anatomy,
  Playground,
  playgroundText: "Switch the bars, the lines and the direction, and take the surface off.",
  examples: [
    {
      id: "basic",
      title: "A long list",
      text: "The root has a height; the viewport scrolls in it. The region has a name, for whoever Tabs to it.",
      Demo: Logbook,
      source: published(basicSource),
    },
    {
      id: "both",
      title: "Both ways",
      text: "A table wider and longer than its box: two scrollbars, and a Corner where they meet.",
      Demo: TideTable,
      source: published(bothSource),
    },
    {
      id: "fade",
      title: "Fading edges",
      text: "The viewport has variables that say how far there is to go past each edge.",
      Demo: Fading,
      source: published(fadeSource),
    },
    {
      id: "row",
      title: "A row",
      text: "One horizontal bar. What takes the focus scrolls into view by itself.",
      Demo: Signals,
      source: published(rowSource),
    },
    {
      id: "grows",
      title: "Only when needed",
      text: "With a max-height there is no bar, and no Tab stop, until something overflows.",
      Demo: Manifest,
      source: published(growsSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Stop on the viewport, only while something overflows" },
    { caps: ["↓", "↑"], match: ["ArrowDown", "ArrowUp"], does: "Scroll a line" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "Scroll sideways, where there is width to" },
    { caps: ["PgDn", "PgUp", "Space"], match: ["PageDown", "PageUp", " "], does: "Scroll a page" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Go to the start or the end" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds the rest. Give it a height or a max-height; without the stylesheet, give the viewport height: 100% too. It is Base UI's ScrollArea.Root.",
      props: [
        [
          "overflowEdgeThreshold",
          "number or per edge, 0 by default",
          "Pixels past an edge before the edge's data attribute appears.",
        ],
      ],
    },
    {
      part: "Viewport",
      text: "What scrolls, with the browser's own scrolling. It takes the focus only while something overflows.",
      props: [["role, aria-label", "string", 'role="region" and a name, so the Tab stop says what it is.']],
    },
    { part: "Content", text: "Around what scrolls, so that a change of its size is noticed.", props: [] },
    {
      part: "Scrollbar",
      text: "The track, hidden from screen readers. A click on it jumps there.",
      props: [
        ["orientation", '"vertical" (default) | "horizontal"', "Which way it scrolls."],
        ["keepMounted", "boolean", "Stays in the page when nothing overflows."],
      ],
    },
    { part: "Thumb", text: "The part to drag, sized by how much is in view.", props: [] },
    { part: "Corner", text: "Where the two bars meet.", props: [] },
  ],
  attributes: [
    ["data-part", "Always: scroll-area-root, -viewport, -content, -scrollbar, -thumb, -corner"],
    ["data-has-overflow-x, data-has-overflow-y", "On the root, viewport, content and bars while there is more"],
    ["data-overflow-x-start, data-overflow-x-end, data-overflow-y-start, data-overflow-y-end", "Past which edges"],
    ["data-scrolling", "While it scrolls"],
    ["data-hovering", "On a bar while the pointer is over the area"],
    ["data-orientation", "On the bars and the thumbs"],
    ["--scroll-area-overflow-y-start, -y-end, -x-start, -x-end", "Pixels left past each edge, on the viewport"],
    ["--scroll-area-thumb-height, --scroll-area-thumb-width", "On the bars"],
  ],
};
