import { useState } from "react";
import { Drawer } from "../../drawer";
import { CloseIcon } from "../../drawer/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one drawer
const W = 264;
const BUTTON = 40;
const TOP = BUTTON + 40;
const HEIGHT = 190;
const TITLE = TOP + 30;
const TEXT = TOP + 66;
const ACTIONS = TOP + HEIGHT - 58;

type Seen = { open: boolean; title: string };

function Behaviour({ open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>aria-haspopup="dialog" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP - 6 }}>role="dialog"</code>
      <code style={{ top: TITLE + 4 }}>aria-labelledby → Title</code>
      <code style={{ top: TEXT + 8 }}>aria-describedby → Description</code>
      <code style={{ top: ACTIONS + 12 }}>Swipe, Escape, focus in and back</code>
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
        data-part="drawer-trigger"
        data-popup-open={open || undefined}
        style={{ ...at, top: 0, width: 150, height: BUTTON }}
      >
        Look in the pack
      </div>
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div
          data-part="drawer-popup"
          data-swipe-direction="down"
          style={{ ...at, top: TOP, width: W, height: HEIGHT, maxHeight: "none", transform: "none" }}
        />
        <div
          data-part="drawer-title"
          style={{ ...at, top: TITLE, left: 16, width: W - 60, overflow: "hidden", whiteSpace: "nowrap" }}
        >
          {title}
        </div>
        <div data-part="drawer-description" style={{ ...at, top: TEXT, left: 16, width: W - 32, fontSize: "0.85rem" }}>
          Rope, a lantern and most of a sandwich.
        </div>
        <div data-part="drawer-close" style={{ ...at, top: ACTIONS, left: W - 112, width: 96, height: BUTTON }}>
          Zip it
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
  const [title, setTitle] = useState("Your pack");
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const seen: Seen = { open, title };

  // back to front: each plane is drawn from the state of the drawer beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Swipe, focus and roles, from Base UI", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "drawer.css over data attributes", node: <Surface {...seen} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={TOP + HEIGHT}>
      <div className="driver drawer-driver">
        <label htmlFor="drawer-specimen-title">Specimen title</label>
        <input
          id="drawer-specimen-title"
          className="drawer-field"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* not modal and in a box of the panel, so that it can stay open while the planes are turned */}
        <Drawer.Root open={open} onOpenChange={(next) => setOpen(next)} modal={false} disablePointerDismissal>
          <Drawer.Trigger>Open the specimen</Drawer.Trigger>
          <Drawer.Content container={box} backdrop={null} viewport={{ className: "drawer-inline" }}>
            <Drawer.Title>{title}</Drawer.Title>
            <Drawer.Description>Drag it down to shut it.</Drawer.Description>
            <Drawer.Close>Zip it</Drawer.Close>
            <Drawer.Close aria-label="Close the specimen" icon={<CloseIcon />} />
          </Drawer.Content>
        </Drawer.Root>
        <div ref={setBox} className="drawer-slot">
          {!open && <p>Open it here, rename it, and every layer follows.</p>}
        </div>
      </div>
    </Exploder>
  );
}
