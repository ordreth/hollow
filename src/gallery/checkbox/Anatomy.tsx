import { type CSSProperties, useState } from "react";
import { Checkbox } from "../../checkbox";
import { CheckIcon } from "../../checkbox/icons";
import { Field } from "../../field";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one checkbox
const W = 264;
const HEIGHT = 128;
const BOX = 88;
const TOP = 20;

type Seen = { checked: boolean; mixed: boolean };

const ariaChecked = ({ checked, mixed }: Seen) => (mixed ? "mixed" : String(checked));

function Behaviour(seen: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="checkbox"</code>
      <code style={{ top: 26 }}>aria-checked="{ariaChecked(seen)}"</code>
      <code style={{ top: 44 }}>aria-labelledby → Label</code>
      <code style={{ top: 68 }}>Space ticks, Enter sends the form</code>
      <code style={{ top: 92 }}>hidden input: submits by name</code>
    </div>
  );
}

function Core({ checked, mixed }: Seen) {
  return (
    <div className="bones">
      <span style={{ top: TOP, width: BOX, height: BOX, alignItems: "flex-start" }}>Root</span>
      {(checked || mixed) && (
        <span
          style={{
            top: TOP + 18,
            left: 8,
            width: BOX - 16,
            height: BOX - 28,
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
        >
          Indicator
        </span>
      )}
      <span style={{ top: TOP + 24, left: BOX + 16, width: W - BOX - 16, height: 24 }}>Label</span>
    </div>
  );
}

function Surface({ checked, mixed }: Seen) {
  const state = mixed ? { "data-indeterminate": "" } : checked ? { "data-checked": "" } : { "data-unchecked": "" };
  return (
    <>
      <span
        data-checkbox=""
        data-part="checkbox-root"
        {...state}
        style={{ "--checkbox-size": `${BOX}px`, position: "absolute", top: TOP, left: 0 } as CSSProperties}
      >
        {(checked || mixed) && (
          <span data-part="checkbox-indicator" {...state}>
            <CheckIcon />
          </span>
        )}
      </span>
      <span className="checkbox-specimen-name" style={{ top: TOP + 24, left: BOX + 16 }}>
        Specimen box
      </span>
    </>
  );
}

export function Anatomy() {
  const [checked, setChecked] = useState(true);
  const [mixed, setMixed] = useState(false);
  const seen = { checked, mixed };

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Ticking, the mixed state, names and submission, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "checkbox.css over data attributes", node: <Surface {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Field.Label>
            <Checkbox.Root
              checked={checked}
              indeterminate={mixed}
              onCheckedChange={(next) => {
                setChecked(next);
                setMixed(false);
              }}
              indicator={<CheckIcon />}
            />
            Specimen box
          </Field.Label>
        </Field.Root>
        <button type="button" className="checkbox-mix" aria-pressed={mixed} onClick={() => setMixed(!mixed)}>
          Half tick it
        </button>
        <p>Tick it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
