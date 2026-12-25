import { Field } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

export default function Lamp() {
  return (
    <Field.Root name="lamp">
      {/* a group is no input, so its label is a div */}
      <Field.Label nativeLabel={false} render={<div />}>
        Lamp colour
      </Field.Label>
      <RadioGroup.Root defaultValue="Amber" style={{ flexDirection: "row", gap: "1.25rem" }}>
        {["Amber", "Teal", "Violet"].map((name) => (
          <Field.Item key={name}>
            <Field.Label>
              <RadioGroup.Item value={name} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </RadioGroup.Root>
      <Field.Description>Arrows move and choose.</Field.Description>
    </Field.Root>
  );
}
