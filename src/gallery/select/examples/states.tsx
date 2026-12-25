import { Field } from "@base-ui/react/field";
import { Select } from "../../../select";
import { ChevronIcon } from "../../../select/icons";

const items = [
  { value: "pear", label: "Pear" },
  { value: "plum", label: "Plum" },
];

function One({ label, ...root }: { label: string; defaultValue?: string; disabled?: boolean; readOnly?: boolean }) {
  return (
    <Select.Root items={items} {...root}>
      <div>
        <Select.Label>{label}</Select.Label>
        <Select.Trigger icon={<ChevronIcon />}>
          <Select.Value placeholder="Nothing yet" />
        </Select.Trigger>
      </div>
      <Select.Content>
        {items.map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export default function States() {
  return (
    <>
      <One label="Empty" />
      <One label="Filled" defaultValue="pear" />
      <One label="Read only" defaultValue="pear" readOnly />
      <One label="Disabled" disabled />
      <Field.Root invalid>
        <One label="Invalid" />
      </Field.Root>
    </>
  );
}
