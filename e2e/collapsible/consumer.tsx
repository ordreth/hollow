import { Button } from "@ordreth/hollow/button";
import { Collapsible } from "@ordreth/hollow/collapsible";
import { ChevronIcon } from "@ordreth/hollow/collapsible/icons";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Collapsible add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => `Collapsible row ${index}`).map((name) => (
          <Collapsible.Root key={name}>
            <Collapsible.Trigger>{name}</Collapsible.Trigger>
            <Collapsible.Content>Inside {name}</Collapsible.Content>
          </Collapsible.Root>
        ))}
    </>
  );
}

export default function CollapsiblePart() {
  return (
    <>
      <Collapsible.Root>
        <Collapsible.Trigger>Collapsible plain</Collapsible.Trigger>
        <Collapsible.Content>Collapsible plain content</Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger className="rounded-none" icon={<ChevronIcon />}>
          Collapsible restyled
        </Collapsible.Trigger>
        <Collapsible.Content>Collapsible restyled content</Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root disabled>
        <Collapsible.Trigger>Collapsible out of use</Collapsible.Trigger>
        <Collapsible.Content>Collapsible unreachable</Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger render={<Button />}>Collapsible as a button</Collapsible.Trigger>
        <Collapsible.Content>Collapsible button content</Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger>Collapsible {"unbroken".repeat(12)}</Collapsible.Trigger>
        <Collapsible.Content>Collapsible{"endless".repeat(20)}</Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger>Collapsible searched</Collapsible.Trigger>
        <Collapsible.Content hiddenUntilFound>
          <span id="collapsible-deep">Collapsible buried word</span>
        </Collapsible.Content>
      </Collapsible.Root>
      <Many />
    </>
  );
}
