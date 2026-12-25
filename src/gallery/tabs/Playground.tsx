import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { Tabs } from "../../tabs";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

// how far down each chamber lies, in metres
const depths = {
  Entrance: 4,
  "Great hall": 38,
  Sump: 71,
  Chimney: 22,
  "Boulder choke": 55,
  Rift: 64,
  "Crystal aven": 17,
  "The long crawl": 46,
};
type Chamber = keyof typeof depths;
const all = Object.keys(depths) as Chamber[];

export function Playground() {
  const [chamber, setChamber] = useState<Chamber>("Entrance");
  const [on, setOn] = useState({
    surface: true,
    indicator: true,
    vertical: false,
    focus: false,
    loop: true,
    closed: false,
    many: false,
    rtl: false,
  });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const chambers = on.many ? all : all.slice(0, 3);
  const chosen = chambers.includes(chamber) ? chamber : "Entrance";
  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const orientation = on.vertical ? "vertical" : "horizontal";
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Tabs } from "@ordreth/hollow/tabs";',
    on.surface && 'import "@ordreth/hollow/tabs/tabs.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    `<Tabs.Root defaultValue="Entrance"${on.vertical ? ' orientation="vertical"' : ""}>`,
    `  <Tabs.List aria-label="Chambers"${on.focus ? " activateOnFocus" : ""}${on.loop ? "" : " loopFocus={false}"}>`,
    ...chambers.map(
      (name) => `    <Tabs.Tab value="${name}"${on.closed && name === "Sump" ? " disabled" : ""}>${name}</Tabs.Tab>`,
    ),
    on.indicator && "    <Tabs.Indicator />",
    "  </Tabs.List>",
    ...chambers.map((name) => `  <Tabs.Panel value="${name}">${depths[name]} m down</Tabs.Panel>`),
    "</Tabs.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="tabs-scene" dir={on.rtl ? "rtl" : "ltr"}>
            {/* the chosen chamber is lit in the rock */}
            <div className="tabs-rock" aria-hidden="true">
              {chambers.map((name) => (
                <span key={name} data-lit={name === chosen ? "" : undefined} style={{ top: `${depths[name]}%` }} />
              ))}
            </div>
            <Tabs.Root
              // Base UI measures the active tab again when something resizes: turning the layout round only moves it
              key={`${orientation}-${on.rtl}-${on.many}`}
              {...bare}
              orientation={orientation}
              value={chosen}
              onValueChange={setChamber}
            >
              <Tabs.List {...bare} aria-label="Chambers" activateOnFocus={on.focus} loopFocus={on.loop}>
                {chambers.map((name) => (
                  <Tabs.Tab {...bare} key={name} value={name} disabled={on.closed && name === "Sump"}>
                    {/* the playground can turn these around, and they are not in a right-to-left language */}
                    <bdi>{name}</bdi>
                  </Tabs.Tab>
                ))}
                {on.indicator && <Tabs.Indicator {...bare} />}
              </Tabs.List>
              {chambers.map((name) => (
                <Tabs.Panel {...bare} key={name} value={name}>
                  <b className="tabs-depth">
                    <bdi>{depths[name]} m</bdi>
                  </b>
                  <bdi>below the mouth of the cave</bdi>
                </Tabs.Panel>
              ))}
            </Tabs.Root>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers, looks and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Indicator" on={on.indicator} onChange={toggle("indicator")} />
          <Toggle label="Vertical" on={on.vertical} onChange={toggle("vertical")} />
          <Toggle label="Activate on focus" on={on.focus} onChange={toggle("focus")} />
          <Toggle label="Arrows go round" on={on.loop} onChange={toggle("loop")} />
          <Toggle label="Sump closed" on={on.closed} onChange={toggle("closed")} />
          <Toggle label="Many chambers" on={on.many} onChange={toggle("many")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
