import { useState } from "react";
import { Field, Form } from "../../../field";

// stands in for your server: it answers with what is wrong, by the name of the field
const create = async (team: string): Promise<Record<string, string>> =>
  team === "hollow" ? { team: "That name is taken." } : {};

export default function NewTeam() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [made, setMade] = useState("");
  return (
    <Form<{ team: string }>
      errors={errors}
      onFormSubmit={async ({ team }) => {
        const found = await create(team);
        setErrors(found);
        setMade(found.team ? "" : `Created: ${team}`);
      }}
    >
      <Field.Root name="team">
        <Field.Label>Team name</Field.Label>
        <Field.Input defaultValue="hollow" required />
        <Field.Error />
      </Field.Root>
      <button type="submit">Create the team</button>
      <output>{made}</output>
    </Form>
  );
}
