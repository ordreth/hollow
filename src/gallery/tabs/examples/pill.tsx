import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const ranges = ["Day", "Week", "Month"];

export default function Range() {
  return (
    <Tabs.Root className="tabs-demo" defaultValue="Week">
      <Tabs.List aria-label="Range">
        {ranges.map((range) => (
          <Tabs.Tab key={range} value={range}>
            {range}
          </Tabs.Tab>
        ))}
        {/* the same variables, a pill behind the tab instead of a line under it */}
        <Tabs.Indicator
          style={{
            top: 0,
            bottom: "auto",
            height: "var(--active-tab-height)",
            translate: "var(--active-tab-left) var(--active-tab-top)",
            borderRadius: "99px",
            background: "color-mix(in srgb, var(--ui-accent) 22%, transparent)",
            zIndex: -1,
          }}
        />
      </Tabs.List>
      {ranges.map((range) => (
        <Tabs.Panel key={range} value={range}>
          Water levels for the last {range.toLowerCase()}.
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
