import { useState } from "react";
import { Field } from "../../field";
import { OTPField } from "../../otp-field";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one field
const W = 264;
const HEIGHT = 84;
const TOP = 30;
const BOX = 48;
const boxes = [0, 1, 2, 3];
const step = (W - 2 * 8) / 4 + 8;

function Behaviour({ value }: { value: string }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>group, labelled by the label</code>
      <code style={{ top: TOP + 4 }}>autocomplete="one-time-code"</code>
      <code style={{ top: TOP + 22 }}>one Tab stop, arrows, paste</code>
      <code style={{ top: TOP + 40 }}>hidden input value="{value}"</code>
    </div>
  );
}

function Core() {
  return (
    <div className="otp-field-bones">
      <span style={{ top: 0, height: 22, width: 90 }}>Root</span>
      {boxes.map((box) => (
        <span key={box} style={{ top: TOP, height: BOX, width: step - 8, left: box * step }}>
          Input
        </span>
      ))}
    </div>
  );
}

function Surface({ value }: { value: string }) {
  return (
    <div data-part="otp-field-root" style={{ width: W, height: HEIGHT, alignItems: "end", gap: 8 }}>
      {boxes.map((box) => (
        <div
          key={box}
          data-part="otp-field-input"
          data-filled={value[box] ? "" : undefined}
          data-complete={value.length === 4 ? "" : undefined}
          style={{ flex: 1, height: BOX, display: "grid", placeItems: "center" }}
        >
          {value[box]}
        </div>
      ))}
    </div>
  );
}

export function Anatomy() {
  // said once, here: the live field and the planes show the same thing
  const [value, setValue] = useState("73");

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Typing, pasting, autofill and the form, from Base UI",
      hollow: true,
      node: <Behaviour value={value} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "otp-field.css over data attributes", node: <Surface value={value} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Field.Label>Chamber code</Field.Label>
          <OTPField.Root length={4} value={value} onValueChange={setValue} autoComplete="off">
            <OTPField.Input />
            {boxes.slice(1).map((box) => (
              <OTPField.Input key={box} aria-label={`Chamber code, character ${box + 1} of 4`} />
            ))}
          </OTPField.Root>
        </Field.Root>
        <p>Change it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
