import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

export default function States() {
  return (
    <>
      <Tabs.Root className="tabs-demo" defaultValue="Upper cave">
        <Tabs.List aria-label="One closed">
          <Tabs.Tab value="Upper cave">Upper cave</Tabs.Tab>
          {/* focus can reach it, so it can be found; it cannot be chosen */}
          <Tabs.Tab value="Flooded cave" disabled>
            Flooded cave
          </Tabs.Tab>
          <Tabs.Tab value="Dry cave">Dry cave</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="Upper cave">Open all year.</Tabs.Panel>
        <Tabs.Panel value="Dry cave">Bring water.</Tabs.Panel>
      </Tabs.Root>
      {/* without an Indicator the active tab marks itself */}
      <Tabs.Root className="tabs-demo" defaultValue="Granite">
        <Tabs.List aria-label="No indicator">
          <Tabs.Tab value="Granite">Granite</Tabs.Tab>
          <Tabs.Tab value="Basalt">Basalt</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="Granite">Slow to cool, coarse of grain.</Tabs.Panel>
        <Tabs.Panel value="Basalt">Quick to cool, fine of grain.</Tabs.Panel>
      </Tabs.Root>
    </>
  );
}
