import { motion } from "motion/react";
import { useState } from "react";
import { ContextMenu } from "../../context-menu";
import { springPopup } from "../../context-menu/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one menu
const W = 264;
const H = 190;
const entries = ["Sow", "Weed", "Mulch"];
const area = { top: 4, left: 20, width: 224, height: 182 };
const popup = { top: 56, left: 76, width: 152, height: 120 };

function Behaviour({ open, at }: { open: boolean; at: string }) {
  return (
    <div className="aria">
      <code style={{ top: area.top + 10 }}>contextmenu, long press</code>
      <code style={{ top: popup.top + 8 }}>{open ? 'role="menu"' : "not in the document"}</code>
      {open && <code style={{ top: popup.top + 34 }}>role="menuitem"</code>}
      {open && <code style={{ top: popup.top + 60 }}>{at ? `focus: ${at}` : "arrows move, letters jump"}</code>}
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={area}>Trigger</span>
      <span style={popup}>Content</span>
      <span style={{ top: popup.top + 82, left: popup.left + 16, width: popup.width - 32, height: 28 }}>Item</span>
    </div>
  );
}

// closed, the popup is a ghost of itself: faded words would be unreadable ones
const ghost = { background: "none", border: "1px dashed var(--ui-border)", boxShadow: "none" };

function Surface({ open, at }: { open: boolean; at: string }) {
  return (
    <>
      <div className="context-menu-bed" style={{ position: "absolute", ...area }}>
        Bed
      </div>
      <div data-part="context-menu-popup" style={{ position: "absolute", ...popup, ...(!open && ghost) }}>
        {entries.map((entry) => (
          <div key={entry} data-part="context-menu-item" data-highlighted={(open && at === entry) || undefined}>
            {entry}
          </div>
        ))}
      </div>
    </>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState("");

  // back to front: each plane is drawn from the state of the menu beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Right click, long press, focus and ARIA, from Base UI",
      hollow: true,
      node: <Behaviour open={open} at={at} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "context-menu.css over data attributes", node: <Surface open={open} at={at} /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg className="curve" viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" aria-hidden="true">
          <motion.path
            key={String(open)}
            d={`M20 ${H - 14} C 60 70, 92 10, 136 56 S 210 56, ${W - 16} 52`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <ContextMenu.Root
      onOpenChange={(next) => setOpen(next)}
      onItemHighlighted={(item) => setAt(item?.textContent ?? "")}
    >
      <Exploder planes={planes} width={W} height={H}>
        <div className="driver">
          <ContextMenu.Trigger className="plot" role="group" aria-label="Specimen bed">
            Right-click or press and hold here
          </ContextMenu.Trigger>
          <ContextMenu.Content aria-label="Specimen actions" render={springPopup}>
            {entries.map((entry) => (
              <ContextMenu.Item key={entry}>{entry}</ContextMenu.Item>
            ))}
          </ContextMenu.Content>
          <p>Open it and move, and every layer follows.</p>
        </div>
      </Exploder>
    </ContextMenu.Root>
  );
}
