import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { useState } from "react";
import { Autocomplete } from "../../../autocomplete";

const roles = ["Designer", "Developer", "Editor", "Researcher"];

export default function RoleForm() {
  const [saved, setSaved] = useState("");
  return (
    <Form onFormSubmit={(values) => setSaved(`Saved: ${values.role}`)}>
      <Field.Root name="role">
        <Field.Label>Role</Field.Label>
        <br />
        <Autocomplete.Root items={roles} required>
          <Autocomplete.Input placeholder="What do you do?" />
          <Autocomplete.Content>
            <Autocomplete.List>
              {(role: string) => (
                <Autocomplete.Item key={role} value={role}>
                  {role}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Root>
        <Field.Error match="valueMissing">Say what you do to continue.</Field.Error>
      </Field.Root>
      <button type="submit">Save role</button>
      <output>{saved}</output>
    </Form>
  );
}
