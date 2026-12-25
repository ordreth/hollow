import { Field, Fieldset } from "../../../field";
import { RadioGroup, type RootProps } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

type StateProps = RootProps<string> & { legend: string; choices: string[]; off?: string; invalid?: boolean };

function State({ legend, choices, off, invalid, ...props }: StateProps) {
  return (
    <Field.Root invalid={invalid}>
      <Fieldset.Root render={<RadioGroup.Root {...props} />}>
        <Fieldset.Legend>{legend}</Fieldset.Legend>
        {choices.map((name) => (
          <Field.Item key={name} disabled={name === off}>
            <Field.Label>
              <RadioGroup.Item value={name} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
      {invalid && <Field.Error match>Something is off.</Field.Error>}
    </Field.Root>
  );
}

export default function States() {
  return (
    <>
      <State legend="One sold out" choices={["Dawn", "Noon", "Dusk"]} off="Noon" defaultValue="Dawn" />
      <State legend="Already decided" choices={["North", "South"]} defaultValue="South" readOnly />
      <State legend="Closed for winter" choices={["Upper hall", "Lower hall"]} defaultValue="Upper hall" disabled />
      <State legend="Not quite" choices={["Left fork", "Right fork"]} invalid />
    </>
  );
}
