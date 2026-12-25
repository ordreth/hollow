import { motion } from "motion/react";
import { useState } from "react";
import { PreviewCard } from "../../preview-card";
import { springPopup } from "../../preview-card/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one card
const W = 264;
const LINK = 40;
const TOP = LINK + 14;
const HEIGHT = 96;
const TITLE = TOP + 14;
const TEXT = TOP + 42;
const LEFT = (W - 150) / 2;
const at = { position: "absolute", margin: 0 } as const;

function Behaviour({ open }: { open: boolean }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>a link, with its href</code>
      <code style={{ top: 20 }}>{open ? "data-popup-open" : "opens on hover and focus"}</code>
      <code style={{ top: TITLE + 8 }}>no role: extra to the link</code>
      <code style={{ top: TEXT + 14 }}>Escape, delays, placement</code>
    </div>
  );
}

function Core() {
  const box = (name: string, top: number, height: number, left = 0, width = W) => (
    <span style={{ top, height, left, width }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Trigger", 0, LINK, LEFT, 150)}
      {box("Arrow", LINK + 2, 12, W / 2 - 22, 44)}
      {box("Content", TOP, HEIGHT)}
    </div>
  );
}

function Surface({ open }: { open: boolean }) {
  return (
    <>
      <span
        data-part="preview-card-trigger"
        style={{ ...at, top: 8, left: LEFT, width: 150, textAlign: "center", textDecoration: "underline" }}
      >
        Tonight's tides
      </span>
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="preview-card-popup" style={{ ...at, top: TOP, width: W, maxWidth: W, height: HEIGHT }} />
        <div data-part="preview-card-arrow" data-side="bottom" style={{ ...at, top: TOP - 5, left: W / 2 - 5 }} />
        <span style={{ ...at, top: TITLE, left: 16, fontWeight: 700 }}>High water 21:40</span>
        <span style={{ ...at, top: TEXT, left: 16, width: W - 32, fontSize: "0.85rem" }}>
          The full table is one click away.
        </span>
      </div>
    </>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  // back to front: each plane is drawn from the state of the card beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Hover, focus and delays, from Base UI", hollow: true, node: <Behaviour open={open} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "preview-card.css over data attributes", node: <Surface open={open} /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg
          className="curve"
          viewBox={`0 0 ${W} ${TOP + HEIGHT}`}
          width={W}
          height={TOP + HEIGHT}
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            key={String(open)}
            d={`M8 ${TOP + HEIGHT - 10} C 60 ${TOP + 18}, 100 ${TOP - 34}, 146 ${TOP + 14} S 214 ${TOP + 30}, ${W - 8} ${TOP + 20}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Exploder planes={planes} width={W} height={TOP + HEIGHT}>
      <div className="driver card-driver">
        <PreviewCard.Root onOpenChange={(next) => setOpen(next)}>
          <PreviewCard.Trigger href="#/preview-card" style={{ justifySelf: "center" }}>
            Tonight's tides
          </PreviewCard.Trigger>
          <PreviewCard.Content container={slot} collisionAvoidance={{ side: "none" }} render={springPopup}>
            <PreviewCard.Arrow />
            High water 21:40. The full table is one click away.
          </PreviewCard.Content>
        </PreviewCard.Root>
        <div ref={setSlot} className="card-slot">
          {!open && <p>Point at the link or Tab to it, and every layer follows.</p>}
        </div>
      </div>
    </Exploder>
  );
}
