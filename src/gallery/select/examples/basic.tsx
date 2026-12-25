import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

export default function Basic() {
  return (
    <Select.Root items={fruits}>
      <Select.Label>Fruit</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value placeholder="Pick a fruit" />
      </Select.Trigger>
      <Select.Content>
        {fruits.map(({ value, label }) => (
          <Select.Item key={value} value={value} indicator={<CheckIcon />}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
