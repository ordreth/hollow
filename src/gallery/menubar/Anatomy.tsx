import { motion } from "motion/react";
import { useState } from "react";
import { Menubar } from "../../menubar";
import { springPopup } from "../../menubar/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one bar with its menu
const W = 264;
const H = 190;
const names = ["Clay", "Kiln"];
const entries = ["Wedge", "Throw", "Trim"];
const bar = { top: 4, left: 20, width: 224, height: 46 };
const word = (index: number) => ({ top: bar.top + 4, left: bar.left + 6 + index * 74, width: 70, height: 36 });
const popup = { top: 58, left: 26, width: 152, height: 120 };

type Seen = { open: string; at: string };

function Behaviour({ open, at }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: bar.top + 14 }}>role="menubar"</code>
      <code style={{ top: popup.top + 8 }}>{open ? 'role="menu"' : "not in the document"}</code>
      {open && <code style={{ top: popup.top + 34 }}>role="menuitem"</code>}
      <code style={{ top: popup.top + 60 }}>{at ? `focus: ${at}` : "one Tab stop, arrows move"}</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ ...bar, justifyContent: "flex-end", alignItems: "center" }}>Root</span>
      {names.map((name, index) => (
        <span key={name} style={{ ...word(index), alignItems: "center", justifyContent: "center", padding: 0 }}>
          Trigger
        </span>
      ))}
      <span style={popup}>Content</span>
      <span style={{ top: popup.top + 82, left: popup.left + 16, width: popup.width - 32, height: 28 }}>Item</span>
    </div>
  );
}

// closed, the popup is a ghost of itself: faded words would be unreadable ones
const ghost = { background: "none", border: "1px dashed var(--ui-border)", boxShadow: "none" };

function Surface({ open, at }: Seen) {
  return (
    <>
      <div data-part="menubar-root" style={{ position: "absolute", ...bar, padding: 0 }} />
      {names.map((name, index) => (
        <span
          key={name}
          data-part="menubar-trigger"
          data-popup-open={open === name ? "" : undefined}
          style={{ position: "absolute", ...word(index), display: "grid", placeItems: "center" }}
        >
          {name}
        </span>
      ))}
      <div data-part="menubar-popup" style={{ position: "absolute", ...popup, ...(!open && ghost) }}>
        {entries.map((entry) => (
          <div key={entry} data-part="menubar-item" data-highlighted={(open && at === entry) || undefined}>
            {entry}
          </div>
        ))}
      </div>
    </>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState("");
  const [at, setAt] = useState("");

  // back to front: each plane is drawn from the state of the bar beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "One Tab stop, from menu to menu, focus and ARIA, from Base UI",
      hollow: true,
      node: <Behaviour open={open} at={at} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "menubar.css over data attributes", node: <Surface open={open} at={at} /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg className="curve" viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" aria-hidden="true">
          <motion.path
            key={open}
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
    <Exploder planes={planes} width={W} height={H}>
      <div className="driver">
        <Menubar.Root aria-label="Specimen bar">
          {names.map((name) => (
            <Menubar.Menu
              key={name}
              // the one that closes may say so after the next one opened
              onOpenChange={(next) => setOpen((now) => (next ? name : now === name ? "" : now))}
              onItemHighlighted={(item) => setAt(item?.textContent ?? "")}
            >
              <Menubar.Trigger>{name}</Menubar.Trigger>
              <Menubar.Content render={springPopup}>
                {entries.map((entry) => (
                  <Menubar.Item key={entry}>{entry}</Menubar.Item>
                ))}
              </Menubar.Content>
            </Menubar.Menu>
          ))}
        </Menubar.Root>
        <p>Open one and move, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
