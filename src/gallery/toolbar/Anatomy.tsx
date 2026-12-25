import { useState } from "react";
import { Toolbar } from "../../toolbar";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one bar
const W = 264;
const H = 128;
const TOP = 34;
const EDGE = 4;
const GAP = 4;
const ITEM = { width: 66, height: 44 };
const WIDTH = 3 * ITEM.width + 2 * GAP + 2 * EDGE;
const LEFT = (W - WIDTH) / 2;

const tools = ["Nick", "Fold", "Glue"];
const place = (index: number) => ({ left: LEFT + EDGE + index * (ITEM.width + GAP), top: TOP + EDGE, ...ITEM });
const frame = { position: "absolute", left: LEFT, top: TOP, width: WIDTH, height: ITEM.height + 2 * EDGE } as const;

type Seen = { at: string; used: string };

function Behaviour({ at, used }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="toolbar"</code>
      <code style={{ top: 24 }}>aria-orientation="horizontal"</code>
      <code style={{ top: 92 }}>{at ? `focus: ${at}` : "one Tab stop, arrows move"}</code>
      <code style={{ top: 114 }}>{used ? `last: ${used}` : "nothing pressed yet"}</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      {/* taller than the others draw it, for its name under the buttons */}
      <span style={{ ...frame, height: frame.height + 18, alignItems: "flex-end" }}>Root</span>
      {tools.map((tool, index) => (
        <span key={tool} style={{ ...place(index), alignItems: "center", justifyContent: "center", padding: 0 }}>
          Button
        </span>
      ))}
    </div>
  );
}

function Surface({ at }: Seen) {
  return (
    <>
      <span data-toolbar="" data-orientation="horizontal" style={{ ...frame, padding: 0 }} />
      {tools.map((tool, index) => (
        <span
          key={tool}
          data-toolbar-button=""
          style={{
            position: "absolute",
            ...place(index),
            ...(at === tool && { outline: "2px solid var(--ui-accent)" }),
          }}
        >
          {tool}
        </span>
      ))}
    </>
  );
}

export function Anatomy() {
  const [at, setAt] = useState("");
  const [used, setUsed] = useState("");

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "One Tab stop, the arrows and the role, from Base UI",
      hollow: true,
      node: <Behaviour at={at} used={used} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "toolbar.css over data attributes", node: <Surface at={at} used={used} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={H}>
      <div className="driver">
        <Toolbar.Root aria-label="Specimen tools">
          {tools.map((tool) => (
            <Toolbar.Button
              key={tool}
              onClick={() => setUsed(tool)}
              onFocus={() => setAt(tool)}
              onBlur={() => setAt("")}
            >
              {tool}
            </Toolbar.Button>
          ))}
        </Toolbar.Root>
        <p>Arrow along it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
