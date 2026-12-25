import { Toggle } from "../../../toggle";
import "../../../toggle/toggle.css";

const states = [
  { name: "Up", props: {} },
  { name: "Down", props: { defaultPressed: true } },
  { name: "Jammed", props: { disabled: true } },
  { name: "Jammed down", props: { disabled: true, defaultPressed: true } },
];

export default function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "0.75rem" }}>
      {states.map(({ name, props }) => (
        <Toggle key={name} {...props}>
          {name}
        </Toggle>
      ))}
      {/* a disabled fieldset disables its buttons, and the stylesheet dims them */}
      <fieldset disabled style={{ display: "flex", gap: "0.75rem", border: 0, padding: 0, margin: 0 }}>
        <Toggle>Closed shaft</Toggle>
      </fieldset>
    </div>
  );
}
