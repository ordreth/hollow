import { useState } from "react";
import { Field } from "../../field";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one field
const W = 264;
const HEIGHT = 128;
const INPUT = 26;
const TEXT = 76;
const ERROR = 102;
const help = "We answer there.";

type Seen = { value: string; error: string };

function Behaviour({ error }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>label for → Input</code>
      <code style={{ top: INPUT + 6 }}>aria-invalid="{String(!!error)}"</code>
      <code style={{ top: INPUT + 24 }}>aria-describedby → {error ? "Description, Error" : "Description"}</code>
      <code style={{ top: TEXT + 4 }}>data-filled, data-dirty, data-touched</code>
      <code style={{ top: ERROR + 4 }}>validates, and submits by name</code>
    </div>
  );
}

function Core({ error }: Seen) {
  const box = (name: string, top: number, height: number, width = W) => (
    <span style={{ top, height, width }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Label", 0, 20, 120)}
      {box("Input", INPUT, 42)}
      {box("Description", TEXT, 20, 170)}
      {error && box("Error", ERROR, 20, 200)}
    </div>
  );
}

function Surface({ value, error }: Seen) {
  const at = { position: "absolute", left: 0, margin: 0, overflow: "hidden", whiteSpace: "nowrap" } as const;
  return (
    <>
      <div data-part="field-label" style={{ ...at, top: 0 }}>
        Specimen email
      </div>
      <div
        data-part="field-input"
        data-invalid={error ? "" : undefined}
        style={{ ...at, top: INPUT, width: W, height: 42 }}
      >
        {value}
      </div>
      <div data-part="field-description" style={{ ...at, top: TEXT }}>
        {help}
      </div>
      <div data-part="field-error" style={{ ...at, top: ERROR }}>
        {error}
      </div>
    </>
  );
}

export function Anatomy() {
  const [value, setValue] = useState("echo@cave.example");
  // said once, here: the live field and the planes show the same thing
  const error = !value ? "Say where to answer." : value.includes("@") ? "" : "An address needs an @.";
  const seen = { value, error };

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Names, descriptions, validity and submission, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "field.css over data attributes", node: <Surface {...seen} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Field.Root invalid={!!error}>
          <Field.Label>Specimen email</Field.Label>
          <Field.Input value={value} onValueChange={setValue} autoComplete="off" spellCheck={false} />
          <Field.Description>{help}</Field.Description>
          {error && <Field.Error match>{error}</Field.Error>}
        </Field.Root>
        <p>Take the @ out, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
