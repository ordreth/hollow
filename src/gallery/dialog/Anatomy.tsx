import { motion } from "motion/react";
import { useState } from "react";
import { Dialog } from "../../dialog";
import { CloseIcon } from "../../dialog/icons";
import { springPopup } from "../../dialog/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one dialog
const W = 264;
const BUTTON = 40;
const TOP = BUTTON + 12;
const HEIGHT = 190;
const TITLE = TOP + 18;
const TEXT = TOP + 54;
const ACTIONS = TOP + HEIGHT - 58;

type Seen = { open: boolean; title: string };

function Behaviour({ open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>aria-haspopup="dialog" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP - 6 }}>role="dialog"</code>
      <code style={{ top: TITLE + 4 }}>aria-labelledby → Title</code>
      <code style={{ top: TEXT + 8 }}>aria-describedby → Description</code>
      <code style={{ top: ACTIONS + 12 }}>Escape, focus in and back</code>
    </div>
  );
}

function Core() {
  const box = (name: string, top: number, height: number, left = 0, width = W) => (
    <span style={{ top, height, left, width }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Trigger", 0, BUTTON, 0, 150)}
      {box("Content", TOP, HEIGHT)}
      {box("Title", TITLE, 28, 16, 180)}
      {box("Description", TEXT, 46, 16, W - 32)}
      {box("Close", ACTIONS, BUTTON, W - 112, 96)}
    </div>
  );
}

function Surface({ open, title }: Seen) {
  const at = { position: "absolute", margin: 0 } as const;
  return (
    <>
      <div
        data-part="dialog-trigger"
        data-popup-open={open || undefined}
        style={{ ...at, top: 0, width: 150, height: BUTTON }}
      >
        Leave the cave
      </div>
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="dialog-popup" style={{ ...at, top: TOP, width: W, height: HEIGHT }} />
        <div
          data-part="dialog-title"
          style={{ ...at, top: TITLE, left: 16, width: W - 60, overflow: "hidden", whiteSpace: "nowrap" }}
        >
          {title}
        </div>
        <div data-part="dialog-description" style={{ ...at, top: TEXT, left: 16, width: W - 32, fontSize: "0.85rem" }}>
          The echo stays behind. You can come back for it.
        </div>
        <div data-part="dialog-close" style={{ ...at, top: ACTIONS, left: W - 112, width: 96, height: BUTTON }}>
          Stay
        </div>
      </div>
    </>
  );
}

function Icons() {
  return (
    <div className="marks">
      <span style={{ top: TITLE + 4, left: W - 32 }}>
        <CloseIcon />
      </span>
    </div>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Leave the cave?");
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const seen: Seen = { open, title };

  // back to front: each plane is drawn from the state of the dialog beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Focus, Escape and roles, from Base UI", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "dialog.css over data attributes", node: <Surface {...seen} /> },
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
            d={`M8 ${TOP + HEIGHT - 16} C 60 ${TOP + 30}, 110 ${TOP - 30}, 150 ${TOP + 30} S 214 ${TOP + 48}, ${W - 8} ${TOP + 38}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Exploder planes={planes} width={W} height={TOP + HEIGHT}>
      <div className="driver dialog-driver">
        <label htmlFor="specimen-title">Specimen title</label>
        <input id="specimen-title" className="dialog-field" value={title} onChange={(e) => setTitle(e.target.value)} />
        {/* not modal and in a box of the panel, so that it can stay open while the planes are turned */}
        <Dialog.Root open={open} onOpenChange={(next) => setOpen(next)} modal={false} disablePointerDismissal>
          <Dialog.Trigger>Open the specimen</Dialog.Trigger>
          <Dialog.Content
            container={box}
            backdrop={null}
            viewport={{ className: "dialog-inline" }}
            render={springPopup}
          >
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Description>The echo stays behind.</Dialog.Description>
            <Dialog.Close>Stay</Dialog.Close>
            <Dialog.Close aria-label="Close the specimen" icon={<CloseIcon />} />
          </Dialog.Content>
        </Dialog.Root>
        <div ref={setBox} className="dialog-slot">
          {!open && <p>Open it here, rename it, and every layer follows.</p>}
        </div>
      </div>
    </Exploder>
  );
}
