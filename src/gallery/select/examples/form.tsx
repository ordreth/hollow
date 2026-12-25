import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { useState } from "react";
import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const plans = [
  { value: "solo", label: "Solo" },
  { value: "team", label: "Team" },
];

export default function PlanForm() {
  const [saved, setSaved] = useState("");
  return (
    <Form onFormSubmit={(values) => setSaved(`Saved: ${values.plan}`)}>
      <Field.Root name="plan">
        <Select.Root items={plans} required>
          <Select.Label>Plan</Select.Label>
          <Select.Trigger icon={<ChevronIcon />}>
            <Select.Value placeholder="Pick a plan" />
          </Select.Trigger>
          <Select.Content>
            {plans.map(({ value, label }) => (
              <Select.Item key={value} value={value} indicator={<CheckIcon />}>
                {label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
        <Field.Error match="valueMissing">Pick a plan to continue.</Field.Error>
      </Field.Root>
      <button type="submit">Save plan</button>
      <output>{saved}</output>
    </Form>
  );
}
