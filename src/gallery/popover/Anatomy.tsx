import { motion } from "motion/react";
import { useState } from "react";
import { Popover } from "../../popover";
import { CloseIcon } from "../../popover/icons";
import { springPopup } from "../../popover/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one popover
const W = 264;
const BUTTON = 40;
const TOP = BUTTON + 14;
const HEIGHT = 108;
const TITLE = TOP + 16;
const TEXT = TOP + 44;
const LEFT = (W - 150) / 2;

function Behaviour({ open }: { open: boolean }) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>aria-haspopup="dialog" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP + 2 }}>role="dialog"</code>
      <code style={{ top: TITLE + 8 }}>aria-labelledby → Title</code>
      <code style={{ top: TEXT + 10 }}>aria-describedby → Description</code>
      <code style={{ top: TEXT + 40 }}>Escape, focus in and back</code>
    </div>
  );
}

function Core() {
  const box = (name: string, top: number, height: number, left = 0, width = W) => (
    <span style={{ top, height, left, width }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Trigger", 0, BUTTON, LEFT, 150)}
      {box("Arrow", BUTTON + 2, 12, W / 2 - 22, 44)}
      {box("Content", TOP, HEIGHT)}
      {box("Title", TITLE, 24, 16, 170)}
      {box("Description", TEXT, 44, 16, W - 32)}
      {box("Close", TOP + 8, 28, W - 40, 32)}
    </div>
  );
}

function Surface({ open }: { open: boolean }) {
  const at = { position: "absolute", margin: 0 } as const;
  return (
    <>
      <div
        data-part="popover-trigger"
        data-popup-open={open || undefined}
        style={{ ...at, top: 0, left: LEFT, width: 150, height: BUTTON, display: "grid", placeItems: "center" }}
      >
        What is inside?
      </div>
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="popover-popup" style={{ ...at, top: TOP, width: W, maxWidth: W, height: HEIGHT }} />
        <div data-part="popover-arrow" data-side="bottom" style={{ ...at, top: TOP - 5, left: W / 2 - 5 }} />
        <div data-part="popover-title" style={{ ...at, top: TITLE, left: 16 }}>
          An empty room
        </div>
        <div data-part="popover-description" style={{ ...at, top: TEXT, left: 16, width: W - 32, fontSize: "0.85rem" }}>
          Put anything in it: text, a field, a list.
        </div>
      </div>
    </>
  );
}

function Icons() {
  return (
    <div className="marks">
      <span style={{ top: TITLE, left: W - 32 }}>
        <CloseIcon />
      </span>
    </div>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  // back to front: each plane is drawn from the state of the popover beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Focus, Escape and placement, from Base UI",
      hollow: true,
      node: <Behaviour open={open} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "popover.css over data attributes", node: <Surface open={open} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons /> },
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
            d={`M8 ${TOP + HEIGHT - 12} C 60 ${TOP + 20}, 100 ${TOP - 34}, 146 ${TOP + 16} S 214 ${TOP + 34}, ${W - 8} ${TOP + 22}`}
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
      <div className="driver popover-driver">
        {/* a press beside it or a focus that leaves does not close this one, so the planes can be turned */}
        <Popover.Root
          open={open}
          onOpenChange={(next, { reason }) => {
            if (reason !== "outside-press" && reason !== "focus-out") setOpen(next);
          }}
        >
          <Popover.Trigger style={{ justifySelf: "center" }}>What is inside?</Popover.Trigger>
          <Popover.Content container={slot} collisionAvoidance={{ side: "none" }} render={springPopup}>
            <Popover.Arrow />
            <Popover.Title>An empty room</Popover.Title>
            <Popover.Description>Put anything in it.</Popover.Description>
            <Popover.Close aria-label="Leave the room" icon={<CloseIcon />} />
          </Popover.Content>
        </Popover.Root>
        <div ref={setSlot} className="popover-slot">
          {!open && <p>Open it, take it apart, and every layer follows.</p>}
        </div>
      </div>
    </Exploder>
  );
}
