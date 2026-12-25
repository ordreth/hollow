import { useState } from "react";
import { ToggleGroup } from "../../toggle-group";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one group
const W = 264;
const HEIGHT = 128;
const TOP = 34;
const EDGE = 3;
const GAP = 2;
const ITEM = { width: 64, height: 54 };
const WIDTH = 3 * ITEM.width + 2 * GAP + 2 * EDGE;
const LEFT = (W - WIDTH) / 2;

const items = [
  { value: "N", name: "Specimen north" },
  { value: "E", name: "Specimen east" },
  { value: "S", name: "Specimen south" },
];
const place = (index: number) => ({ left: LEFT + EDGE + index * (ITEM.width + GAP), top: TOP + EDGE, ...ITEM });
const frame = { position: "absolute", left: LEFT, top: TOP, width: WIDTH, height: ITEM.height + 2 * EDGE } as const;

type Seen = { pressed: string[] };

function Behaviour({ pressed }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="group"</code>
      <code style={{ top: 24 }}>aria-pressed="{String(pressed.includes("N"))}" on N</code>
      <code style={{ top: 56 }}>one Tab stop, arrows move</code>
      <code style={{ top: 108 }}>value: [{pressed.join(", ")}]</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      {/* taller than the others draw it, for its name under the items */}
      <span style={{ ...frame, height: frame.height + 18, alignItems: "flex-end" }}>Root</span>
      {items.map(({ value }, index) => (
        <span key={value} style={{ ...place(index), alignItems: "center", justifyContent: "center", padding: 0 }}>
          Item
        </span>
      ))}
    </div>
  );
}

function Surface({ pressed }: Seen) {
  return (
    <>
      <span data-toggle-group="" data-orientation="horizontal" style={{ ...frame, padding: 0 }} />
      {items.map(({ value }, index) => (
        <span
          key={value}
          data-toggle-group-item=""
          {...(pressed.includes(value) ? { "data-pressed": "" } : {})}
          style={{ position: "absolute", ...place(index) }}
        >
          {value}
        </span>
      ))}
    </>
  );
}

export function Anatomy() {
  const [pressed, setPressed] = useState(["N"]);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Which are pressed, the arrows and the names, from Base UI",
      hollow: true,
      node: <Behaviour pressed={pressed} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "toggle-group.css over data attributes", node: <Surface pressed={pressed} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <ToggleGroup.Root aria-label="Specimen bearing" value={pressed} onValueChange={setPressed}>
          {items.map(({ value, name }) => (
            <ToggleGroup.Item key={value} value={value} aria-label={name}>
              {value}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <p>Press one, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
