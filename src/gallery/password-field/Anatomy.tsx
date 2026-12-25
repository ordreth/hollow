import { useState } from "react";
import { Field } from "../../field";
import { PasswordField } from "../../password-field";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one field
const W = 264;
const HEIGHT = 76;
const TOP = 30;
const BOX = 44;
const BUTTON = 48;

type Look = { length: number; revealed: boolean };

function Behaviour({ revealed }: { revealed: boolean }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>label for → input, autocomplete</code>
      <code style={{ top: TOP + 4 }}>input type="{revealed ? "text" : "password"}"</code>
      <code style={{ top: TOP + 22 }}>button aria-pressed="{String(revealed)}"</code>
      <code style={{ top: TOP + 40 }}>hides on submit, restores on reset</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ top: 0, height: 24, width: 90 }}>Label</span>
      <span style={{ top: TOP, height: BOX, width: W - BUTTON - 4 }}>Input</span>
      <span style={{ top: TOP, height: BOX, width: BUTTON, left: W - BUTTON }}>Toggle</span>
    </div>
  );
}

function Surface({ length, revealed }: Look) {
  const shown = revealed ? { "data-revealed": "" } : {};
  return (
    <div style={{ width: W, height: HEIGHT }}>
      <div style={{ height: TOP }}>Vault password</div>
      <div data-part="password-field-group" style={{ width: W, height: BOX }}>
        {/* dots and crosses, not the password: the planes have no use for it */}
        <div data-part="password-field-input" style={{ flex: 1 }}>
          {(revealed ? "×" : "•").repeat(length)}
        </div>
        <div data-part="password-field-toggle" {...shown} />
      </div>
    </div>
  );
}

export function Anatomy() {
  // said once, here: the live field and the planes show the same thing
  const [length, setLength] = useState(8);
  const [revealed, setRevealed] = useState(false);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Showing, hiding, autofill and the form, from Base UI",
      hollow: true,
      node: <Behaviour revealed={revealed} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    {
      name: "Surface",
      text: "password-field.css over data attributes",
      node: <Surface length={length} revealed={revealed} />,
    },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root>
          <Field.Label>Specimen password</Field.Label>
          <PasswordField.Root revealed={revealed} onRevealedChange={setRevealed}>
            <PasswordField.Group>
              <PasswordField.Input
                autoComplete="off"
                defaultValue="rock-fan"
                onValueChange={(value) => setLength(Math.min(value.length, 16))}
              />
              <PasswordField.Toggle aria-label="Show the specimen" />
            </PasswordField.Group>
          </PasswordField.Root>
        </Field.Root>
        <p>Change it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
