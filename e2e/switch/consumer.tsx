import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { Switch } from "@ordreth/hollow/switch";
import { CheckIcon } from "@ordreth/hollow/switch/icons";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Switch add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
          // biome-ignore lint/a11y/noLabelWithoutControl: the switch inside is the control
          <label key={index} className="block">
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            Switch row {index}
          </label>
        ))}
    </>
  );
}

export default function SwitchPart() {
  const [sent, setSent] = useState("");
  return (
    <>
      <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
        <Field.Root name="power">
          <Field.Label>
            <Switch.Root required>
              <Switch.Thumb>
                <CheckIcon />
              </Switch.Thumb>
            </Switch.Root>
            Switch power
          </Field.Label>
          <Field.Description>Switch about the power</Field.Description>
          <Field.Error />
        </Field.Root>
        <button type="submit">Save switch</button>
        <output>{sent}</output>
      </Form>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the switch inside is the control */}
      <label>
        <Switch.Root className="rounded-none">
          <Switch.Thumb />
        </Switch.Root>
        Switch restyled
      </label>
      <div dir="rtl">
        <Switch.Root aria-label="Switch mirrored" defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </div>
      <Tooltip.Root>
        <Tooltip.Trigger
          render={
            <Switch.Root aria-label="Switch hinted">
              <Switch.Thumb />
            </Switch.Root>
          }
        />
        <Tooltip.Content>Switch hint</Tooltip.Content>
      </Tooltip.Root>
      <Fieldset.Root disabled>
        <Fieldset.Legend>Switch shut</Fieldset.Legend>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the switch inside is the control */}
        <label>
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          Switch outside a field
        </label>
      </Fieldset.Root>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the switch inside is the control */}
      <label className="block">
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        Switch {"long ".repeat(30)}
      </label>
      <Many />
    </>
  );
}
