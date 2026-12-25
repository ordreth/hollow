import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

export default function Report() {
  return (
    <Tabs.Root className="tabs-demo" defaultValue="Finder">
      <Tabs.List aria-label="Report">
        <Tabs.Tab value="Finder">Finder</Tabs.Tab>
        <Tabs.Tab value="Notes">Notes</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      {/* keepMounted: a hidden panel stays in the page, so what was typed stays too */}
      <Tabs.Panel value="Finder" keepMounted>
        <label className="tabs-field">
          Your name
          <input type="text" autoComplete="off" />
        </label>
      </Tabs.Panel>
      <Tabs.Panel value="Notes" keepMounted>
        <label className="tabs-field">
          What you found
          <textarea rows={2} />
        </label>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
