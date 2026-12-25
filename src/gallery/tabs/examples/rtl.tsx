import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const drinks = [
  ["الشاي", "مع النعناع."],
  ["القهوة", "بالهيل."],
  ["العصير", "من الرمان."],
] as const;

export default function Drinks() {
  return (
    // dir lays it out; DirectionProvider turns the left and right arrows around
    <DirectionProvider direction="rtl">
      <div className="tabs-demo" dir="rtl" lang="ar">
        <Tabs.Root defaultValue="الشاي">
          <Tabs.List aria-label="المشروبات">
            {drinks.map(([name]) => (
              <Tabs.Tab key={name} value={name}>
                {name}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
          {drinks.map(([name, note]) => (
            <Tabs.Panel key={name} value={name}>
              {note}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </DirectionProvider>
  );
}
