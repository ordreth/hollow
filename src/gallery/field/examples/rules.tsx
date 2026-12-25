import { Field } from "../../../field";

const rules = (value: unknown) => {
  const name = String(value);
  if (name.length < 3) return "Three letters or more.";
  if (!/^[a-z0-9-]+$/.test(name)) return "Small letters, digits and dashes only.";
  return null;
};

export default function Username() {
  return (
    <Field.Root name="username" validationMode="onChange" validate={rules}>
      <Field.Label>Username</Field.Label>
      <Field.Input autoComplete="off" spellCheck={false} />
      <Field.Description>It goes in your address.</Field.Description>
      <Field.Error />
      <Field.Validity>{({ validity }) => validity.valid && <output>That will do.</output>}</Field.Validity>
    </Field.Root>
  );
}
