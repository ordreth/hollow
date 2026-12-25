import { useState } from "react";
import { Toggle } from "../../toggle";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one button
const W = 264;
const HEIGHT = 128;
const BOX = { top: 32, left: 40, width: 184, height: 64 };

type Seen = { pressed: boolean };

function Behaviour({ pressed }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>&lt;button type="button"&gt;</code>
      <code style={{ top: 26 }}>aria-pressed="{String(pressed)}"</code>
      <code style={{ top: 58 }}>Space or Enter presses it</code>
      <code style={{ top: 108 }}>the name never changes</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ ...BOX, alignItems: "center", justifyContent: "center" }}>Toggle</span>
    </div>
  );
}

function Surface({ pressed }: Seen) {
  return (
    <span
      data-toggle=""
      data-part="toggle-root"
      {...(pressed ? { "data-pressed": "" } : {})}
      style={{ position: "absolute", ...BOX }}
    >
      Specimen toggle
    </span>
  );
}

export function Anatomy() {
  const [pressed, setPressed] = useState(true);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Pressing, the keyboard and aria-pressed, from Base UI",
      hollow: true,
      node: <Behaviour pressed={pressed} />,
    },
    { name: "Core", text: "One named part, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "toggle.css over data attributes", node: <Surface pressed={pressed} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Toggle pressed={pressed} onPressedChange={setPressed}>
          Specimen toggle
        </Toggle>
        <p>Press it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
