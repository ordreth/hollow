import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Select } from "@ordreth/hollow/select";
import { CheckIcon, ChevronIcon } from "@ordreth/hollow/select/icons";
import { springPopup } from "@ordreth/hollow/select/motion";

const many = Array.from({ length: 1000 }, (_, index) => ({ value: `${index}`, label: `Option ${index}` }));
const long = "Administrator with full access to billing, members and every single workspace of the company";

function One({ name, items }: { name: string; items: { value: string; label: string }[] }) {
  return (
    <Select.Root items={items}>
      <Select.Trigger aria-label={name} icon={<ChevronIcon />}>
        <Select.Value placeholder={name} />
      </Select.Trigger>
      <Select.Content {...(name === "Motion" && { render: springPopup })}>
        {items.map(({ value, label }) => (
          <Select.Item key={value} value={value} indicator={<CheckIcon />}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export default function SelectPart() {
  return (
    <>
      <Form>
        <Field.Root name="required">
          <Select.Root required>
            <Select.Trigger aria-label="Required">
              <Select.Value placeholder="Required" />
            </Select.Trigger>
          </Select.Root>
        </Field.Root>
        <button type="submit">Save select</button>
      </Form>
      <One name="Motion" items={[{ value: "a", label: "Alpha" }]} />
      <One name="Long list" items={many} />
      <div className="flex justify-end">
        <One name="Wide" items={[{ value: "long", label: long }]} />
      </div>
    </>
  );
}
