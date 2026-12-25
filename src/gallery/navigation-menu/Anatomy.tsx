import { motion } from "motion/react";
import { useState } from "react";
import { NavigationMenu } from "../../navigation-menu";
import { ChevronIcon } from "../../navigation-menu/icons";
import { springPopup } from "../../navigation-menu/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one menu
const W = 264;
const BAR = 40;
const TOP = BAR + 12;
const HEIGHT = 92;
const TAB = 112;
const LEFT = (W - TAB * 2 - 4) / 2;
const panels: Record<string, string[]> = { Tides: ["High water", "Low water"], Winds: ["Today", "Tonight"] };
const names = Object.keys(panels);
const at = { position: "absolute", margin: 0 } as const;

type Seen = { open: string | null };

function Behaviour({ open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 0 }}>nav, a list, buttons and links</code>
      {names.map((name, index) => (
        <code key={name} style={{ top: 16 + index * 14 }}>
          {name}: aria-expanded="{String(open === name)}"
        </code>
      ))}
      <code style={{ top: TOP + 24 }}>hover, delays, arrows, Escape</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      {names.map((name, index) => (
        <span key={name} style={{ top: 0, left: LEFT + index * (TAB + 4), width: TAB, height: 36 }}>
          Trigger
        </span>
      ))}
      <span style={{ top: BAR, left: W / 2 - 24, width: 48, height: 12 }}>Arrow</span>
      <span style={{ top: TOP + 4, width: W, height: HEIGHT - 4 }}>Popup and Content</span>
    </div>
  );
}

function Surface({ open }: Seen) {
  return (
    <>
      {names.map((name, index) => (
        <span
          key={name}
          data-part="navigation-menu-trigger"
          data-popup-open={open === name ? "" : undefined}
          style={{ ...at, top: 0, left: LEFT + index * (TAB + 4), width: TAB, justifyContent: "center" }}
        >
          {name}
          <ChevronIcon />
        </span>
      ))}
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="navigation-menu-popup" style={{ ...at, top: TOP, width: W, height: HEIGHT, maxWidth: W }} />
        <div data-part="navigation-menu-arrow" data-side="bottom" style={{ ...at, top: TOP - 5, left: W / 2 - 5 }} />
        {panels[open ?? "Tides"]?.map((words, index) => (
          <span key={words} style={{ ...at, top: TOP + 18 + index * 34, left: 20 }}>
            {words}
          </span>
        ))}
      </div>
    </>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState<string | null>(null);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  // back to front: each plane is drawn from the state of the menu beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Hover, focus, the keyboard and ARIA, from Base UI",
      hollow: true,
      node: <Behaviour open={open} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "navigation-menu.css over data attributes", node: <Surface open={open} /> },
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
      <div className="driver site-driver">
        <NavigationMenu.Root aria-label="Specimen" value={open} onValueChange={setOpen}>
          <NavigationMenu.List>
            {names.map((name) => (
              <NavigationMenu.Item key={name} value={name}>
                <NavigationMenu.Trigger icon={<ChevronIcon />}>{name}</NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <ul className="site-rows">
                    {panels[name]?.map((words) => (
                      <li key={words}>
                        <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                          {words}
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
          <NavigationMenu.Popup container={slot} collisionAvoidance={{ side: "none" }} render={springPopup}>
            <NavigationMenu.Arrow />
          </NavigationMenu.Popup>
        </NavigationMenu.Root>
        <div ref={setSlot} className="site-slot">
          {!open && <p>Open one, and every layer follows.</p>}
        </div>
      </div>
    </Exploder>
  );
}
