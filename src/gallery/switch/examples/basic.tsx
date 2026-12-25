import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { Switch } from "../../../switch";
import "../../../switch/switch.css";

const systems = [
  { name: "pump", label: "Air pump", about: "Feeds the lower chamber." },
  { name: "horn", label: "Flood horn", about: "Sounds when the water rises." },
  { name: "beacon", label: "Beacon", about: "Marks the way out." },
];
// the label on one side, the switch on the other
const row = { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "2rem" } as const;

export default function BaseCamp() {
  const [on, setOn] = useState<Record<string, boolean>>({ pump: true });
  const running = systems.filter(({ name }) => on[name]).map(({ label }) => label);
  return (
    <div style={{ display: "grid", gap: "1rem", width: "min(21rem, 100%)", padding: "1.25rem" }}>
      {systems.map(({ name, label, about }) => (
        <Field.Root key={name} name={name} style={row}>
          <div>
            {/* a label beside the switch is tied to it by the Field */}
            <Field.Label>{label}</Field.Label>
            <Field.Description>{about}</Field.Description>
          </div>
          <Switch.Root checked={!!on[name]} onCheckedChange={(next) => setOn({ ...on, [name]: next })}>
            <Switch.Thumb />
          </Switch.Root>
        </Field.Root>
      ))}
      <output>{running.length ? `Running: ${running.join(", ")}.` : "All quiet."}</output>
    </div>
  );
}
