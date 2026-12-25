import { motion } from "motion/react";
import { useState } from "react";
import { DropdownMenu } from "../../dropdown-menu";
import { ChevronIcon } from "../../dropdown-menu/icons";
import { springPopup } from "../../dropdown-menu/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one menu
const W = 264;
const H = 190;
const entries = ["Sound the horn", "Hoist a flag", "Write it down"];
const button = { top: 4, left: 46, width: 172, height: 42 };
const popup = { top: 50, left: 46, width: 172, height: 120 };

function Behaviour({ open, at }: { open: boolean; at: string }) {
  return (
    <div className="aria">
      <code style={{ top: button.top + 4 }}>aria-haspopup="menu"</code>
      <code style={{ top: button.top + 22 }}>aria-expanded="{String(open)}"</code>
      <code style={{ top: popup.top + 14 }}>{open ? 'role="menu"' : "not in the document"}</code>
      {open && <code style={{ top: popup.top + 40 }}>role="menuitem"</code>}
      {open && <code style={{ top: popup.top + 66 }}>{at ? `focus: ${at}` : "arrows move, letters jump"}</code>}
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={button}>Trigger</span>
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
      <button type="button" tabIndex={-1} data-part="dropdown-menu-trigger" style={{ position: "absolute", ...button }}>
        Log book
      </button>
      <div data-part="dropdown-menu-popup" style={{ position: "absolute", ...popup, ...(!open && ghost) }}>
        {entries.map((entry) => (
          <div key={entry} data-part="dropdown-menu-item" data-highlighted={(open && at === entry) || undefined}>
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
      text: "Focus, typeahead and ARIA, from Base UI",
      hollow: true,
      node: <Behaviour open={open} at={at} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "dropdown-menu.css over data attributes", node: <Surface open={open} at={at} /> },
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
    <DropdownMenu.Root
      onOpenChange={(next) => setOpen(next)}
      onItemHighlighted={(item) => setAt(item?.textContent ?? "")}
    >
      <Exploder planes={planes} width={W} height={H}>
        <div className="driver">
          <DropdownMenu.Trigger icon={<ChevronIcon />} style={{ justifySelf: "start" }}>
            Log book
          </DropdownMenu.Trigger>
          <DropdownMenu.Content render={springPopup} side="right">
            {entries.map((entry) => (
              <DropdownMenu.Item key={entry}>{entry}</DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
          <p>Open it and move, and every layer follows.</p>
        </div>
      </Exploder>
    </DropdownMenu.Root>
  );
}
