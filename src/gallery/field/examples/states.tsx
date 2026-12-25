import { Field } from "../../../field";

const width = { width: "14rem" };

export default function States() {
  return (
    <>
      <Field.Root style={width}>
        <Field.Label>Empty</Field.Label>
        <Field.Input placeholder="Nothing yet" />
      </Field.Root>
      <Field.Root style={width}>
        <Field.Label>Filled</Field.Label>
        <Field.Input defaultValue="Stalactite" />
      </Field.Root>
      <Field.Root style={width}>
        <Field.Label>Read only</Field.Label>
        <Field.Input readOnly defaultValue="Stalagmite" />
      </Field.Root>
      <Field.Root style={width} disabled>
        <Field.Label>Disabled</Field.Label>
        <Field.Input defaultValue="Column" />
      </Field.Root>
      <Field.Root style={width} invalid>
        <Field.Label>Invalid</Field.Label>
        <Field.Input defaultValue="Flowstone" />
        <Field.Error match>Something is off.</Field.Error>
      </Field.Root>
    </>
  );
}
