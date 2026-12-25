import { type CSSProperties, useState } from "react";
import { Field } from "../../field";
import { Switch } from "../../switch";
import { CheckIcon } from "../../switch/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one switch
const W = 264;
const HEIGHT = 128;
const TRACK = 136;
const TALL = 72;
const TOP = 28;
const INSET = 2;

type Seen = { checked: boolean };

function Behaviour({ checked }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="switch"</code>
      <code style={{ top: 22 }}>aria-checked="{String(checked)}"</code>
      <code style={{ top: 44 }}>aria-labelledby → Label</code>
      <code style={{ top: 72 }}>Space or Enter turns it</code>
      <code style={{ top: 108 }}>hidden input: submits by name</code>
    </div>
  );
}

function Core({ checked }: Seen) {
  return (
    <div className="bones">
      <span style={{ top: TOP, width: TRACK, height: TALL, alignItems: "flex-start" }}>Root</span>
      <span
        style={{
          top: TOP + INSET,
          left: checked ? TRACK - TALL + INSET : INSET,
          width: TALL - 2 * INSET,
          height: TALL - 2 * INSET,
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        }}
      >
        Thumb
      </span>
      <span style={{ top: TOP + 24, left: TRACK + 16, width: W - TRACK - 16, height: 24 }}>Label</span>
    </div>
  );
}

function Surface({ checked }: Seen) {
  const state = checked ? { "data-checked": "" } : { "data-unchecked": "" };
  return (
    <>
      <span
        data-switch=""
        data-part="switch-root"
        {...state}
        style={
          {
            "--switch-width": `${TRACK}px`,
            "--switch-height": `${TALL}px`,
            position: "absolute",
            top: TOP,
            left: 0,
          } as CSSProperties
        }
      >
        <span data-part="switch-thumb" {...state}>
          {checked && <CheckIcon />}
        </span>
      </span>
      <span className="switch-specimen-name" style={{ top: TOP + 24, left: TRACK + 16 }}>
        Specimen switch
      </span>
    </>
  );
}

export function Anatomy() {
  const [checked, setChecked] = useState(true);
  const seen = { checked };

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Turning, the keyboard, names and submission, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "switch.css over data attributes", node: <Surface {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Field.Label>
            <Switch.Root checked={checked} onCheckedChange={setChecked}>
              <Switch.Thumb>{checked && <CheckIcon />}</Switch.Thumb>
            </Switch.Root>
            Specimen switch
          </Field.Label>
        </Field.Root>
        <p>Turn it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
