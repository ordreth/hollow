import { Fieldset } from "@ordreth/hollow/field";
import { ToggleGroup } from "@ordreth/hollow/toggle-group";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

const months = Array.from({ length: 12 }, (_, index) => `ToggleGroup month ${index + 1}`);

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        ToggleGroup add many
      </button>
      {many && (
        <ToggleGroup.Root multiple aria-label="ToggleGroup many">
          {Array.from({ length: 500 }, (_, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
            <ToggleGroup.Item key={index} value={`${index}`}>
              ToggleGroup row {index}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      )}
    </>
  );
}

export default function ToggleGroupPart() {
  return (
    <>
      <ToggleGroup.Root aria-label="ToggleGroup side" defaultValue={["right"]}>
        <ToggleGroup.Item value="left">ToggleGroup left</ToggleGroup.Item>
        <ToggleGroup.Item value="right">ToggleGroup right</ToggleGroup.Item>
        <ToggleGroup.Item value="restyled" className="rounded-none">
          ToggleGroup restyled
        </ToggleGroup.Item>
        <Tooltip.Root>
          <Tooltip.Trigger render={<ToggleGroup.Item value="hinted">ToggleGroup hinted</ToggleGroup.Item>} />
          <Tooltip.Content>ToggleGroup hint</Tooltip.Content>
        </Tooltip.Root>
      </ToggleGroup.Root>
      <div dir="rtl">
        <ToggleGroup.Root aria-label="ToggleGroup mirrored">
          <ToggleGroup.Item value="one">ToggleGroup first</ToggleGroup.Item>
          <ToggleGroup.Item value="two">ToggleGroup second</ToggleGroup.Item>
        </ToggleGroup.Root>
      </div>
      <ToggleGroup.Root orientation="vertical" aria-label="ToggleGroup stack">
        <ToggleGroup.Item value="top">ToggleGroup top</ToggleGroup.Item>
        <ToggleGroup.Item value="bottom">ToggleGroup bottom</ToggleGroup.Item>
      </ToggleGroup.Root>
      <Fieldset.Root disabled>
        <Fieldset.Legend>ToggleGroup closed</Fieldset.Legend>
        <ToggleGroup.Root aria-label="ToggleGroup shut in">
          <ToggleGroup.Item value="in">ToggleGroup in a fieldset</ToggleGroup.Item>
        </ToggleGroup.Root>
      </Fieldset.Root>
      <ToggleGroup.Root aria-label="ToggleGroup months">
        {months.map((month) => (
          <ToggleGroup.Item key={month} value={month}>
            {month}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      <ToggleGroup.Root aria-label="ToggleGroup wordy">
        <ToggleGroup.Item value="long">ToggleGroup {"long ".repeat(30)}</ToggleGroup.Item>
        <ToggleGroup.Item value="unbroken">ToggleGroup {"unbroken".repeat(12)}</ToggleGroup.Item>
      </ToggleGroup.Root>
      <Many />
    </>
  );
}
