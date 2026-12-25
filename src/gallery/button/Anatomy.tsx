import { ArrowRight, Bell } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../../button";
import { SpinnerIcon } from "../../button/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one button
const W = 264;
const H = 64;
const SIGN = 24;

type Seen = { label: string; pending: boolean };

function Behaviour({ pending }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 0 }}>type="button"</code>
      <code style={{ top: 22 }}>Enter and Space press it</code>
      <code style={{ top: 44 }}>aria-disabled="{String(pending)}"</code>
    </div>
  );
}

function Core() {
  // .bones pushes its second box into a corner, which is for a popup: these all say their name in the middle
  const box = (name: string, left: number, width: number) => (
    <span style={{ top: (H - SIGN) / 2, height: SIGN, left, width, alignItems: "center", justifyContent: "center" }}>
      {name}
    </span>
  );
  return (
    <div className="bones">
      <span style={{ top: 0, height: H, left: 0, width: W }} />
      {box("leading", 12, 56)}
      {box("children", 76, W - 152)}
      {box("icon", W - 68, 56)}
    </div>
  );
}

function Surface({ label, pending }: Seen) {
  return (
    <div
      data-button=""
      data-part="button-root"
      data-disabled={pending ? "" : undefined}
      style={{ position: "absolute", top: 0, width: W, height: H, whiteSpace: "nowrap", overflow: "hidden" }}
    >
      {label}
    </div>
  );
}

function Icons({ pending }: Seen) {
  const top = H / 2 - 8;
  return (
    <div className="marks">
      <span style={{ top, left: 32 }}>{pending ? <SpinnerIcon /> : <Bell size="1em" />}</span>
      <span style={{ top, left: W - 48 }}>
        <ArrowRight size="1em" />
      </span>
    </div>
  );
}

export function Anatomy() {
  const [label, setLabel] = useState("Shout");
  const [pending, setPending] = useState(false);
  const [echoes, setEchoes] = useState(0);
  const seen: Seen = { label: pending ? "Listening…" : label, pending };

  // back to front: each plane is drawn from the state of the button beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Keyboard and disabled, from Base UI", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "A button and two slots", hollow: true, node: <Core /> },
    { name: "Surface", text: "button.css over data attributes", node: <Surface {...seen} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={H}>
      <div className="driver">
        <label htmlFor="specimen-label">Specimen label</label>
        <input id="specimen-label" className="button-field" value={label} onChange={(e) => setLabel(e.target.value)} />
        <motion.div whileTap={{ scale: 0.97 }} style={{ display: "grid" }}>
          <Button
            disabled={pending}
            focusableWhenDisabled
            aria-busy={pending}
            leading={pending ? <SpinnerIcon /> : <Bell size="1em" />}
            icon={<ArrowRight size="1em" />}
            onClick={() => {
              setPending(true);
              setTimeout(() => {
                setPending(false);
                setEchoes((count) => count + 1);
              }, 1500);
            }}
          >
            {seen.label}
          </Button>
        </motion.div>
        <p aria-live="polite">{echoes ? `The cave answered ${echoes}×.` : "Press it and every layer waits with it."}</p>
      </div>
    </Exploder>
  );
}
