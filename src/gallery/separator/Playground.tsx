import { useState } from "react";
import { Separator } from "../../separator";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const ways = ["horizontal", "vertical"] as const;
const lines = ["solid", "dashed", "dotted"] as const;
const widths = ["1px", "4px", "10px"] as const;

export function Playground() {
  const [way, setWay] = useState<(typeof ways)[number]>("horizontal");
  const [line, setLine] = useState<(typeof lines)[number]>("solid");
  const [width, setWidth] = useState<(typeof widths)[number]>("1px");
  const [on, setOn] = useState({ surface: true, decoration: false });
  const flip = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off this one only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const side = way === "horizontal" ? "borderBlockStart" : "borderInlineStart";
  const look = on.surface ? { [`${side}Style`]: line, [`${side}Width`]: width } : undefined;
  const styled = line !== "solid" || width !== "1px";

  const code = [
    'import { Separator } from "@ordreth/hollow/separator";',
    on.surface && 'import "@ordreth/hollow/separator/separator.css";',
    "",
    "<Separator",
    way === "vertical" && '  orientation="vertical"',
    on.decoration && '  aria-hidden="true"',
    on.surface && styled && `  style={{ ${side}Style: "${line}", ${side}Width: "${width}" }}`,
    "/>",
  ];

  return (
    <div className="playground">
      <div className="stage">
        <div className="separator-scene" data-way={way}>
          <div className="separator-side">North passage</div>
          <Separator {...bare} orientation={way} aria-hidden={on.decoration || undefined} style={look} />
          <div className="separator-side">South passage</div>
        </div>
      </div>
      <div className="console">
        <Choice label="Orientation" value={way} options={ways} onChange={setWay} />
        <Choice label="Line" value={line} options={lines} onChange={setLine} />
        <Choice label="Thickness" value={width} options={widths} onChange={setWidth} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={flip("surface")} />
          <Toggle label="Only decoration" on={on.decoration} onChange={flip("decoration")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((part) => part !== false).join("\n")}</Code>
    </div>
  );
}
