import { useState } from "react";
import { Field } from "../../../field";

export default function Biography() {
  const [bio, setBio] = useState("I map caves.");
  return (
    <Field.Root name="bio">
      <Field.Label>Biography</Field.Label>
      <Field.Textarea rows={4} maxLength={160} value={bio} onValueChange={setBio} />
      <Field.Description>{bio.length} of 160</Field.Description>
    </Field.Root>
  );
}
