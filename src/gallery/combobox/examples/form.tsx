import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { useState } from "react";
import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";

const cities = ["Lisbon", "Luanda", "Maputo", "Recife"];

export default function CityForm() {
  const [saved, setSaved] = useState("");
  return (
    <Form onFormSubmit={(values) => setSaved(`Saved: ${values.city}`)}>
      <Field.Root name="city">
        <Field.Label>City</Field.Label>
        <br />
        <Combobox.Root items={cities} required>
          <Combobox.Input placeholder="Where to?" />
          <Combobox.Content>
            <Combobox.Empty>We do not fly there.</Combobox.Empty>
            <Combobox.List>
              {(city: string) => (
                <Combobox.Item key={city} value={city} indicator={<CheckIcon />}>
                  {city}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Root>
        <Field.Error match="valueMissing">Pick a city to continue.</Field.Error>
      </Field.Root>
      <button type="submit">Save city</button>
      <output>{saved}</output>
    </Form>
  );
}
