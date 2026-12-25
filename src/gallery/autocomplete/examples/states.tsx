import { Field } from "@base-ui/react/field";
import { useId } from "react";
import { Autocomplete } from "../../../autocomplete";
import { ChevronIcon } from "../../../autocomplete/icons";

const items = ["Pear", "Plum"];

function One({ label, ...root }: { label: string; defaultValue?: string; disabled?: boolean; readOnly?: boolean }) {
  const id = useId();
  return (
    <Autocomplete.Root items={items} {...root}>
      <div>
        <label htmlFor={id}>{label}</label>
        <br />
        <Autocomplete.InputGroup>
          <Autocomplete.Input id={id} placeholder="Nothing yet" />
          <Autocomplete.Trigger aria-label={`Open: ${label}`} icon={<ChevronIcon />} />
        </Autocomplete.InputGroup>
      </div>
      <Autocomplete.Content>
        <Autocomplete.List>
          {(item: string) => (
            <Autocomplete.Item key={item} value={item}>
              {item}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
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
