import { useState } from "react";
import { Field } from "../../field";
import { NumberField } from "../../number-field";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one field
const W = 264;
const HEIGHT = 76;
const TOP = 30;
const BOX = 44;
const BUTTON = 44;

function Behaviour({ value }: { value: number | null }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>label for → input, aria-roledescription</code>
      <code style={{ top: TOP + 4 }}>input inputmode="numeric", value="{value}"</code>
      <code style={{ top: TOP + 22 }}>buttons "Increase", "Decrease"</code>
      <code style={{ top: TOP + 40 }}>keys, hold, scrub, locale, form</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ top: 0, height: 24, width: 130 }}>ScrubArea</span>
      <span style={{ top: TOP, height: BOX, width: BUTTON }}>−</span>
      <span style={{ top: TOP, height: BOX, width: W - 2 * BUTTON - 8, left: BUTTON + 4 }}>Input</span>
      <span style={{ top: TOP, height: BOX, width: BUTTON, left: W - BUTTON }}>+</span>
    </div>
  );
}

function Surface({ value }: { value: number | null }) {
  return (
    <div data-part="number-field-root" style={{ width: W, height: HEIGHT }}>
      <div data-part="number-field-scrub-area" style={{ height: TOP - 4 }}>
        Specimen
      </div>
      <div data-part="number-field-group" style={{ width: W, height: BOX }}>
        <div data-part="number-field-decrement" />
        <div data-part="number-field-input" style={{ flex: 1 }}>
          {value}
        </div>
        <div data-part="number-field-increment" />
      </div>
    </div>
  );
}

export function Anatomy() {
  // said once, here: the live field and the planes show the same thing
  const [value, setValue] = useState<number | null>(12);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Typing, stepping, formatting and the form, from Base UI",
      hollow: true,
      node: <Behaviour value={value} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "number-field.css over data attributes", node: <Surface value={value} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Field.Label>Specimen count</Field.Label>
          <NumberField.Root value={value} onValueChange={setValue} min={0} max={99} locale="en-US">
            <NumberField.Group>
              <NumberField.Decrement aria-label="One specimen fewer" />
              <NumberField.Input />
              <NumberField.Increment aria-label="One specimen more" />
            </NumberField.Group>
          </NumberField.Root>
        </Field.Root>
        <p>Change it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
