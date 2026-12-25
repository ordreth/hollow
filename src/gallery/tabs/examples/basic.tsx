import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const reports = [
  ["Tides", "High water at 04:12, and again at 16:40."],
  ["Weather", "Fog until noon, then a light wind from the west."],
  ["Daylight", "The sun is up at 05:31 and gone by 21:08."],
] as const;

export default function Harbour() {
  return (
    <Tabs.Root className="tabs-demo" defaultValue="Tides">
      <Tabs.List aria-label="Harbour">
        {reports.map(([name]) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        {/* inside the List: it lies on the active tab */}
        <Tabs.Indicator />
      </Tabs.List>
      {reports.map(([name, report]) => (
        <Tabs.Panel key={name} value={name}>
          {report}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
