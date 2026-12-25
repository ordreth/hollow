import { useState } from "react";
import { Separator } from "../../separator";
import { Toggle } from "../../toggle";
import "../../toggle/toggle.css";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one line
const W = 264;
const HEIGHT = 128;
const lying = { top: 64, left: 40, width: 184 };
const standing = { top: 32, left: 132, height: 64 };

type Seen = { orientation: "horizontal" | "vertical" };

function Behaviour({ orientation }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="separator"</code>
      <code style={{ top: 26 }}>aria-orientation="{orientation}"</code>
      <code style={{ top: 108 }}>takes no focus</code>
    </div>
  );
}

function Core({ orientation }: Seen) {
  const box = orientation === "vertical" ? { ...standing, left: 100, width: 64 } : { ...lying, top: 48, height: 32 };
  return (
    <div className="bones">
      <span style={{ ...box, alignItems: "center", justifyContent: "center" }}>Separator</span>
    </div>
  );
}

function Surface({ orientation }: Seen) {
  return (
    <span
      data-part="separator-root"
      data-orientation={orientation}
      style={{ position: "absolute", ...(orientation === "vertical" ? standing : lying) }}
    />
  );
}

export function Anatomy() {
  const [upright, setUpright] = useState(false);
  const orientation = upright ? "vertical" : "horizontal";

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "The role and the way it lies, from Base UI",
      hollow: true,
      node: <Behaviour orientation={orientation} />,
    },
    { name: "Core", text: "One named part, no looks", hollow: true, node: <Core orientation={orientation} /> },
    { name: "Surface", text: "separator.css over data attributes", node: <Surface orientation={orientation} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <div className="separator-specimen" data-upright={upright || undefined}>
          <span>here</span>
          <Separator orientation={orientation} />
          <span>there</span>
        </div>
        <Toggle pressed={upright} onPressedChange={setUpright}>
          Upright specimen
        </Toggle>
        <p>Stand it up, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
