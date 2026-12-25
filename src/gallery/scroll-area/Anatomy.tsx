import { motion } from "motion/react";
import { useState } from "react";
import { ScrollArea } from "../../scroll-area";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one box
const W = 264;
const HEIGHT = 168;
const LINE = 24;
const reefs = [
  "Skerry",
  "The Teeth",
  "Old Wife",
  "Black Rock",
  "Seal Bank",
  "The Anvil",
  "Long Sand",
  "Gull Ledge",
  "The Maiden",
  "Cold Stones",
  "Widow's Elbow",
  "The Hounds",
  "Bell Shoal",
  "Outer Fang",
];
const travel = reefs.length * LINE - HEIGHT;

type Seen = { top: number };

function Behaviour({ top }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>a viewport that takes the focus while it overflows</code>
      <code style={{ top: 20 }}>the browser scrolls it: scrollTop {Math.round(top)}</code>
      <code style={{ top: 38 }}>bar: aria-hidden</code>
      <code style={{ top: 56 }}>thumb size, drag, track click</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ top: 0, width: W, height: HEIGHT }}>Viewport</span>
      <span style={{ top: 14, left: 16, width: W - 48, height: HEIGHT - 28 }}>Content</span>
      <span style={{ top: 4, left: W - 20, width: 16, height: HEIGHT - 8 }}>|</span>
    </div>
  );
}

const thumb = (HEIGHT * HEIGHT) / (reefs.length * LINE);

function Surface({ top }: Seen) {
  return (
    <div data-part="scroll-area-root" className="log-box log-plane">
      <div style={{ height: HEIGHT - 2, overflow: "hidden" }}>
        <div style={{ translate: `0 ${-top}px` }}>
          {reefs.map((reef) => (
            <div key={reef} style={{ height: LINE, paddingLeft: 14, lineHeight: `${LINE}px` }}>
              {reef}
            </div>
          ))}
        </div>
      </div>
      <div
        data-part="scroll-area-scrollbar"
        data-orientation="vertical"
        style={{ position: "absolute", top: 0, bottom: 0, right: 0 }}
      >
        <div
          data-part="scroll-area-thumb"
          data-orientation="vertical"
          style={{ height: thumb - 2, translate: `0 ${(top / travel) * (HEIGHT - thumb - 2)}px` }}
        />
      </div>
    </div>
  );
}

export function Anatomy() {
  const [top, setTop] = useState(0);

  // back to front: each plane is drawn from how far the box beside them is scrolled
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Thumb sizes, dragging and what overflows, from Base UI",
      hollow: true,
      node: <Behaviour top={top} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "scroll-area.css over data attributes", node: <Surface top={top} /> },
    {
      name: "Scrolling",
      text: "The browser's own: wheel, keys, touch and momentum",
      hollow: true,
      node: (
        <svg className="curve" viewBox={`0 0 ${W} ${HEIGHT}`} width={W} height={HEIGHT} fill="none" aria-hidden="true">
          <motion.path
            d={`M8 ${HEIGHT - 10} C 60 ${HEIGHT - 20}, 90 12, ${W - 8} 8`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.2 + (0.8 * top) / travel }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <ScrollArea.Root className="log-box">
          <ScrollArea.Viewport
            role="region"
            aria-label="Specimen: reefs"
            onScroll={(event) => setTop(Math.min(travel, event.currentTarget.scrollTop))}
          >
            <ScrollArea.Content>
              <ul className="log-lines">
                {reefs.map((reef) => (
                  <li key={reef}>{reef}</li>
                ))}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
        <p>Scroll it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
