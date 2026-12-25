import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Combobox } from "@ordreth/hollow/combobox";
import { CheckIcon, ChevronIcon, CloseIcon } from "@ordreth/hollow/combobox/icons";
import { springPopup } from "@ordreth/hollow/combobox/motion";

const many = Array.from({ length: 1000 }, (_, index) => ({ value: `${index}`, label: `Option ${index}` }));
const long = "Administrator with full access to billing, members and every single workspace of the company";

function Typed({ name, items }: { name: string; items: { value: string; label: string }[] }) {
  return (
    <Combobox.Root items={items}>
      <Combobox.InputGroup>
        <Combobox.Input aria-label={name} placeholder={name} />
        <Combobox.Clear aria-label={`Clear ${name}`} icon={<CloseIcon />} />
        <Combobox.Trigger aria-label={`Open ${name}`} icon={<ChevronIcon />} />
      </Combobox.InputGroup>
      <Combobox.Content {...(name === "Combobox typed" && { render: springPopup })}>
        <Combobox.Empty>Nothing.</Combobox.Empty>
        <Combobox.List>
          {(item: { value: string; label: string }) => (
            <Combobox.Item key={item.value} value={item} indicator={<CheckIcon />}>
              {item.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

export default function ComboboxPart() {
  return (
    <>
      <Form>
        <Field.Root name="needed">
          <Combobox.Root required>
            <Combobox.Input aria-label="Combobox needed" />
          </Combobox.Root>
        </Field.Root>
        <button type="submit">Save combobox</button>
      </Form>
      <Typed name="Combobox typed" items={[{ value: "a", label: "Alpha" }]} />
      <Typed name="Combobox thousand" items={many} />
      <div className="flex justify-end">
        <Typed name="Combobox broad" items={[{ value: "long", label: long }]} />
      </div>
    </>
  );
}
