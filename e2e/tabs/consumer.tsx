import { Tabs } from "@ordreth/hollow/tabs";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Lots() {
  const [lots, setLots] = useState(false);
  const rows = Array.from({ length: 500 }, (_, index) => `Tabs row ${index}`);
  return (
    <>
      <button type="button" onClick={() => setLots(true)}>
        Tabs add many
      </button>
      {lots && (
        <Tabs.Root defaultValue="Tabs row 0">
          <Tabs.List aria-label="Tabs rows">
            {rows.map((row) => (
              <Tabs.Tab key={row} value={row}>
                {row}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
          {rows.map((row) => (
            <Tabs.Panel key={row} value={row}>
              {row} panel
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      )}
    </>
  );
}

function Few({ name, vertical, focus }: { name: string; vertical?: boolean; focus?: boolean }) {
  const tabs = ["one", "two", "three"].map((each) => `${name} ${each}`);
  return (
    <Tabs.Root defaultValue={tabs[0]} orientation={vertical ? "vertical" : "horizontal"}>
      <Tabs.List aria-label={name} activateOnFocus={focus}>
        {tabs.map((each) => (
          <Tabs.Tab key={each} value={each}>
            {each}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {tabs.map((each) => (
        <Tabs.Panel key={each} value={each}>
          {each} panel
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

export default function TabsPart() {
  const many = Array.from({ length: 12 }, (_, index) => `Tabs month ${index + 1}`);
  return (
    <>
      <Few name="Tabs flat" />
      <Few name="Tabs side" vertical focus />
      <Tabs.Root defaultValue="Tabs month 1">
        <Tabs.List aria-label="Tabs months">
          {many.map((each) => (
            <Tabs.Tab key={each} value={each}>
              {each}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
      <Tabs.Root defaultValue="square">
        <Tabs.List aria-label="Tabs own">
          <Tabs.Tab value="square" className="rounded-none">
            Tabs square
          </Tabs.Tab>
          <Tabs.Tab value="round">Tabs round</Tabs.Tab>
          <Tabs.Indicator className="h-1" />
        </Tabs.List>
      </Tabs.Root>
      <Lots />
    </>
  );
}
