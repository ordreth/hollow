import { Select } from "../../select";
import { CheckIcon, ChevronIcon } from "../../select/icons";

export function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="toggle">
      <input
        type="checkbox"
        role="switch"
        aria-checked={on}
        checked={on}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}

export function Choice<T extends string>({ label, value, options, onChange }: ChoiceProps<T>) {
  return (
    <Select.Root value={value} onValueChange={(next) => next && onChange(next)}>
      <div className="choice">
        <Select.Label>{label}</Select.Label>
        <Select.Trigger icon={<ChevronIcon />}>
          <Select.Value />
        </Select.Trigger>
      </div>
      <Select.Content>
        {options.map((option) => (
          <Select.Item key={option} value={option} indicator={<CheckIcon />}>
            {option}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

type ChoiceProps<T> = { label: string; value: T; options: readonly T[]; onChange: (value: T) => void };
