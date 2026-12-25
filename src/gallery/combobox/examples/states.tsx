import { Field } from "@base-ui/react/field";
import { useId } from "react";
import { Combobox } from "../../../combobox";
import { ChevronIcon } from "../../../combobox/icons";

const items = ["Pear", "Plum"];

function One({ label, ...root }: { label: string; defaultValue?: string; disabled?: boolean; readOnly?: boolean }) {
  const id = useId();
  return (
    <Combobox.Root items={items} {...root}>
      <div>
        <label htmlFor={id}>{label}</label>
        <br />
        <Combobox.InputGroup>
          <Combobox.Input id={id} placeholder="Nothing yet" />
          <Combobox.Trigger aria-label={`Open: ${label}`} icon={<ChevronIcon />} />
        </Combobox.InputGroup>
      </div>
      <Combobox.Content>
        <Combobox.List>
          {(item: string) => (
            <Combobox.Item key={item} value={item}>
              {item}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

export default function States() {
  return (
    <>
      <One label="Empty" />
      <One label="Filled" defaultValue="Pear" />
      <One label="Read only" defaultValue="Pear" readOnly />
      <One label="Disabled" disabled />
      <Field.Root invalid>
        <One label="Invalid" />
      </Field.Root>
    </>
  );
}
