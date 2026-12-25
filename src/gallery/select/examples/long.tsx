import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const zones = Intl.supportedValuesOf("timeZone").map((zone) => ({ value: zone, label: zone.replaceAll("_", " ") }));

export default function TimeZone() {
  return (
    <Select.Root items={zones}>
      <Select.Label>Time zone</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value placeholder="Type to jump" />
      </Select.Trigger>
      <Select.Content>
        {zones.map(({ value, label }) => (
          <Select.Item key={value} value={value} indicator={<CheckIcon />}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
