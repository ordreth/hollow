import { useState } from "react";
import { Field, Fieldset } from "../../field";
import { RadioGroup } from "../../radio-group";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one group
const W = 264;
const HEIGHT = 128;
const lamps = ["Carbide", "Candle", "Glow worm"];
const top = (index: number) => 32 + index * 34;

type Seen = { lamp: string };

function Behaviour({ lamp }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="radiogroup", named by the legend</code>
      {lamps.map((name, index) => (
        <code key={name} style={{ top: top(index) + 4 }}>
          role="radio" aria-checked="{String(name === lamp)}" tabindex="{name === lamp ? 0 : -1}"
        </code>
      ))}
    </div>
  );
}

function Core({ lamp }: Seen) {
  return (
    <div className="bones">
      <span style={{ top: 0, height: 20, width: 90 }}>Legend</span>
      {lamps.map((name, index) => (
        <span key={name} style={{ top: top(index), height: 24, width: 60 }}>
          Item
        </span>
      ))}
      {lamps.includes(lamp) && (
        <span style={{ top: top(lamps.indexOf(lamp)) + 3, left: 72, height: 18, width: 90 }}>Indicator</span>
      )}
    </div>
  );
}

function Surface({ lamp }: Seen) {
  return (
    <div data-radio-group="" role="presentation">
      <div data-part="fieldset-legend" className="radio-plane-row" style={{ top: 0 }}>
        Specimen lamp
      </div>
      {lamps.map((name, index) => {
        const checked = name === lamp ? "" : undefined;
        return (
          <div key={name} className="radio-plane-row" style={{ top: top(index) }}>
            <span data-radio="" data-checked={checked}>
              {name === lamp && <span data-part="radio-group-indicator" />}
            </span>
            {name}
          </div>
        );
      })}
    </div>
  );
}

export function Anatomy() {
  const [lamp, setLamp] = useState("Carbide");
  const seen = { lamp };

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Roles, the arrows, one tab stop and the form, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "radio-group.css over data attributes", node: <Surface {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Fieldset.Root render={<RadioGroup.Root value={lamp} onValueChange={(next) => setLamp(next as string)} />}>
            <Fieldset.Legend>Specimen lamp</Fieldset.Legend>
            {lamps.map((name) => (
              <Field.Item key={name}>
                <Field.Label>
                  <RadioGroup.Item value={name} />
                  {name}
                </Field.Label>
              </Field.Item>
            ))}
          </Fieldset.Root>
        </Field.Root>
        <p>Choose another, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
