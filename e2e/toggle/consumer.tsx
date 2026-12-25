import { Fieldset } from "@ordreth/hollow/field";
import { Toggle } from "@ordreth/hollow/toggle";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Toggle add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
          <Toggle key={index}>Toggle row {index}</Toggle>
        ))}
    </>
  );
}

export default function TogglePart() {
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Toggle>Toggle pin</Toggle>
        <Toggle defaultPressed>Toggle held</Toggle>
        <Toggle className="rounded-none">Toggle restyled</Toggle>
        <Toggle aria-label="Toggle sign">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="6" />
          </svg>
        </Toggle>
        <Toggle disabled>Toggle shut</Toggle>
        <Tooltip.Root>
          <Tooltip.Trigger render={<Toggle>Toggle hinted</Toggle>} />
          <Tooltip.Content>Toggle hint</Tooltip.Content>
        </Tooltip.Root>
      </div>
      <Fieldset.Root disabled>
        <Fieldset.Legend>Toggle closed</Fieldset.Legend>
        <Toggle>Toggle in a fieldset</Toggle>
      </Fieldset.Root>
      <Toggle>Toggle {"long ".repeat(30)}</Toggle>
      <Toggle>Toggle {"unbroken".repeat(12)}</Toggle>
      <Many />
    </>
  );
}
