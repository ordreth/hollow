import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function SurveyLog() {
  return (
    <Tabs.Root className="tabs-demo" defaultValue="January">
      {/* the list scrolls sideways, and the arrows bring each tab into view */}
      <Tabs.List aria-label="Survey log">
        {months.map((month) => (
          <Tabs.Tab key={month} value={month}>
            {month}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {months.map((month, index) => (
        <Tabs.Panel key={month} value={month}>
          {month}: {(index + 2) * 35} metres of new passage mapped.
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
