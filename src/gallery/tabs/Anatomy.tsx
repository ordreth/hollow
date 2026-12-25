import { type CSSProperties, useState } from "react";
import { Tabs } from "../../tabs";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one component
const W = 264;
const HEIGHT = 112;
const TAB = 88;
const strata = ["Chalk", "Flint", "Clay"];
const notes: Record<string, string> = { Chalk: "Soft, and pale.", Flint: "Sharp when broken.", Clay: "Holds water." };

type Seen = { layer: string };

function Behaviour({ layer }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 0 }}>role="tablist", with one tab stop</code>
      {strata.map((name, index) => (
        <code key={name} style={{ top: 16 + index * 14 }}>
          role="tab" aria-selected="{String(name === layer)}" tabindex="{name === layer ? 0 : -1}"
        </code>
      ))}
      <code style={{ top: 72 }}>role="tabpanel", named by its tab</code>
    </div>
  );
}

function Core({ layer }: Seen) {
  return (
    <div className="bones">
      {strata.map((name, index) => (
        <span key={name} style={{ top: 0, left: index * TAB, width: TAB - 4, height: 36 }}>
          Tab
        </span>
      ))}
      <span style={{ top: 38, left: strata.indexOf(layer) * TAB, width: TAB - 4, height: 14 }}>Indicator</span>
      <span style={{ top: 58, width: W, height: 54 }}>Panel</span>
    </div>
  );
}

function Surface({ layer }: Seen) {
  const at = {
    "--active-tab-left": `${strata.indexOf(layer) * TAB}px`,
    "--active-tab-width": `${TAB}px`,
  } as CSSProperties;
  return (
    <div className="tabs-plane" data-part="tabs-root">
      <div data-part="tabs-list" data-orientation="horizontal">
        {strata.map((name) => (
          <span key={name} data-tabs-tab="" data-active={name === layer ? "" : undefined}>
            {name}
          </span>
        ))}
        <span data-part="tabs-indicator" data-orientation="horizontal" style={at} />
      </div>
      <div data-part="tabs-panel">{notes[layer]}</div>
    </div>
  );
}

export function Anatomy() {
  const [layer, setLayer] = useState("Chalk");
  const seen = { layer };

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Roles, the arrows and where the active tab is, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "tabs.css over data attributes and variables", node: <Surface {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Tabs.Root value={layer} onValueChange={setLayer}>
          <Tabs.List aria-label="Specimen strata">
            {strata.map((name) => (
              <Tabs.Tab key={name} value={name}>
                {name}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
          {strata.map((name) => (
            <Tabs.Panel key={name} value={name}>
              {notes[name]}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
        <p>Choose another, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
