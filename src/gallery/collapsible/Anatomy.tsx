import { type CSSProperties, useState } from "react";
import { Collapsible } from "../../collapsible";
import { ChevronIcon } from "../../collapsible/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one collapsible
const W = 264;
const HEIGHT = 150;
const TRIGGER = 40;
const BODY = 66;
const TOP = 16;
const note = "A seam of quartz, two fingers wide.";

function Behaviour({ open }: { open: boolean }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>button</code>
      <code style={{ top: 26 }}>aria-expanded="{String(open)}"</code>
      <code style={{ top: 44 }}>aria-controls → Panel</code>
      <code style={{ top: 68 }}>Enter and Space open and shut</code>
      <code style={{ top: 92 }}>hidden="until-found", if asked</code>
    </div>
  );
}

function Core({ open }: { open: boolean }) {
  return (
    <div className="bones">
      <span style={{ top: TOP, width: 190, height: TRIGGER }}>Trigger</span>
      {open && <span style={{ top: TOP + TRIGGER + 8, width: W, height: BODY }}>Panel</span>}
    </div>
  );
}

function Surface({ open }: { open: boolean }) {
  return (
    <div style={{ position: "absolute", top: TOP, left: 0, width: W }}>
      <span
        data-part="collapsible-trigger"
        data-panel-open={open ? "" : undefined}
        className="collapsible-specimen"
        style={{ height: TRIGGER }}
      >
        Specimen note
        <span data-part="collapsible-icon">
          <ChevronIcon />
        </span>
      </span>
      {open && (
        <div
          data-part="collapsible-panel"
          style={{ "--collapsible-panel-height": `${BODY}px`, marginBlockStart: 8 } as CSSProperties}
        >
          <div data-part="collapsible-body">{note}</div>
        </div>
      )}
    </div>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(true);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Opening, ARIA and find-in-page, from Base UI",
      hollow: true,
      node: <Behaviour open={open} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core open={open} /> },
    { name: "Surface", text: "collapsible.css over data attributes", node: <Surface open={open} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger icon={<ChevronIcon />}>Specimen note</Collapsible.Trigger>
          <Collapsible.Content>{note}</Collapsible.Content>
        </Collapsible.Root>
        <p>Open it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
