import { useState } from "react";
import { Avatar } from "../../avatar";
import { Toggle } from "../../toggle";
import "../../toggle/toggle.css";
import { Exploder, type Plane } from "../ui/Exploder";
import { portrait, torn } from "./portraits";

// the geometry every plane shares, so that together they are one face
const W = 264;
const HEIGHT = 160;
const DISC = { top: 32, left: 84, width: 96, height: 96 };

type Seen = { status: string };

function Behaviour({ status }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>loads the picture aside</code>
      <code style={{ top: 26 }}>status: {status}</code>
      <code style={{ top: 140 }}>&lt;img&gt; only once it is here</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ ...DISC, alignItems: "center", justifyContent: "center" }}>Root</span>
      <span style={{ top: 58, left: 110, width: 96, height: 70 }}>Image | Fallback</span>
    </div>
  );
}

function Surface({ status }: Seen) {
  return (
    <span data-part="avatar-root" style={{ position: "absolute", ...DISC, fontSize: "2rem" }}>
      {status === "loaded" ? (
        <img data-part="avatar-image" src={portrait} alt="" />
      ) : (
        <span data-part="avatar-fallback">SA</span>
      )}
    </span>
  );
}

export function Anatomy() {
  const [there, setThere] = useState(true);
  const [status, setStatus] = useState("loading");

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Loading the picture, and choosing what to show, from Base UI",
      hollow: true,
      node: <Behaviour status={status} />,
    },
    { name: "Core", text: "Three named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "avatar.css over data attributes", node: <Surface status={status} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Avatar.Root style={{ width: "4rem", height: "4rem", fontSize: "1.5rem" }}>
          <Avatar.Image src={there ? portrait : torn} alt="Specimen avatar" onLoadingStatusChange={setStatus} />
          <Avatar.Fallback aria-label="Specimen avatar">SA</Avatar.Fallback>
        </Avatar.Root>
        <Toggle pressed={there} onPressedChange={setThere}>
          Specimen photo
        </Toggle>
        <p>Take the photo away, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
