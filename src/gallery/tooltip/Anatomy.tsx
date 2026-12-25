import { Ear } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Tooltip } from "../../tooltip";
import { springPopup } from "../../tooltip/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one tooltip
const W = 264;
const H = 128;
const WORDS = "Listen to the shell";
const popup = { top: 16, left: 46, width: 172, height: 34 };
const button = { top: 66, left: 108, width: 48, height: 48 };

function Behaviour({ open }: { open: boolean }) {
  return (
    <div className="aria">
      <code style={{ top: popup.top + 10 }}>{open ? "no role: for the eyes only" : "not in the document"}</code>
      <code style={{ top: button.top + 8 }}>aria-label="{WORDS}"</code>
      <code style={{ top: button.top + 26 }}>{open ? "data-popup-open" : "opens on hover and focus"}</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={popup}>Content</span>
      <span style={{ top: popup.top + popup.height, left: W / 2 - 22, width: 44, height: 12 }}>Arrow</span>
      <span style={button}>Trigger</span>
    </div>
  );
}

// closed, the popup is a ghost of itself: faded words would be unreadable ones
const ghost = { background: "none", border: "1px dashed var(--ui-border)", color: "var(--ui-text)", boxShadow: "none" };

function Surface({ open }: { open: boolean }) {
  return (
    <>
      <div
        data-part="tooltip-popup"
        style={{ position: "absolute", ...popup, textAlign: "center", ...(!open && ghost) }}
      >
        {WORDS}
      </div>
      {open && (
        <div
          data-part="tooltip-arrow"
          data-side="top"
          style={{ position: "absolute", left: W / 2 - 4, top: popup.top + popup.height - 4, bottom: "auto" }}
        />
      )}
      <button type="button" tabIndex={-1} data-part="tooltip-trigger" style={{ position: "absolute", ...button }}>
        <Ear />
      </button>
    </>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);

  // back to front: each plane is drawn from the state of the tooltip beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Delays, hover and focus, from Base UI", hollow: true, node: <Behaviour open={open} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "tooltip.css over data attributes", node: <Surface open={open} /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg className="curve" viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" aria-hidden="true">
          <motion.path
            key={String(open)}
            d={`M20 ${H - 14} C 60 40, 92 -6, 136 30 S 210 30, ${W - 16} 33`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Tooltip.Root onOpenChange={(next) => setOpen(next)}>
      <Exploder planes={planes} width={W} height={H}>
        <div className="driver">
          <Tooltip.Trigger aria-label={WORDS} style={{ justifySelf: "start" }}>
            <Ear aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Content render={springPopup} side="right">
            <Tooltip.Arrow />
            {WORDS}
          </Tooltip.Content>
          <p>Point at it or Tab to it, and every layer follows.</p>
        </div>
      </Exploder>
    </Tooltip.Root>
  );
}
