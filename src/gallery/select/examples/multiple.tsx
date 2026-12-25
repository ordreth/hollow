import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";
import { springPopup } from "../../../select/motion";

const toppings = [
  { value: "basil", label: "Basil" },
  { value: "olives", label: "Olives" },
  { value: "onion", label: "Onion" },
  { value: "rocket", label: "Rocket" },
];

export default function Multiple() {
  return (
    <Select.Root multiple items={toppings} defaultValue={["basil"]}>
      <Select.Label>Toppings</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value />
      </Select.Trigger>
      <Select.Content render={springPopup}>
        {toppings.map(({ value, label }) => (
          <Select.Item key={value} value={value} indicator={<CheckIcon />}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
