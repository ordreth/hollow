import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const vegetables = [
  { value: "carrot", label: "Carrot" },
  { value: "leek", label: "Leek" },
];
const fruits = [
  { value: "apple", label: "Apple" },
  { value: "cherry", label: "Cherry" },
];
const groups = [
  { name: "Vegetables", items: vegetables },
  { name: "Fruits", items: fruits },
];

export default function Grouped() {
  return (
    <Select.Root items={[...vegetables, ...fruits]}>
      <Select.Label>Grocery</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value placeholder="Pick one" />
      </Select.Trigger>
      <Select.Content>
        {groups.map(({ name, items }, index) => (
          <Select.Group key={name}>
            {index > 0 && <Select.Separator />}
            <Select.GroupLabel>{name}</Select.GroupLabel>
            {items.map(({ value, label }) => (
              <Select.Item key={value} value={value} indicator={<CheckIcon />}>
                {label}
              </Select.Item>
            ))}
          </Select.Group>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
