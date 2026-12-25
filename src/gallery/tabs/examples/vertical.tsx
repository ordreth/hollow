import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const kit = [
  ["Rope", "Sixty metres, dry, and checked by two people."],
  ["Lamp", "Carbide burns for four hours. Carry a candle too."],
  ["Spare boots and warm socks", "The sump is colder than it looks."],
] as const;

export default function Kit() {
  return (
    <Tabs.Root className="tabs-demo" orientation="vertical" defaultValue="Rope">
      {/* activateOnFocus: the arrows choose as they move */}
      <Tabs.List aria-label="Kit" activateOnFocus>
        {kit.map(([name]) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {kit.map(([name, note]) => (
        <Tabs.Panel key={name} value={name}>
          {note}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
