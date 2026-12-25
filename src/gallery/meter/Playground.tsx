import { useState } from "react";
import { Meter } from "../../meter";
import { Slider } from "../../slider";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const names = ["percent", "gigabytes", "degrees"] as const;
type Scale = { min: number; max: number; format?: Intl.NumberFormatOptions; written?: string };
const scales: Record<(typeof names)[number], Scale> = {
  percent: { min: 0, max: 100 },
  gigabytes: {
    min: 0,
    max: 64,
    format: { style: "unit", unit: "gigabyte" },
    written: '{ style: "unit", unit: "gigabyte" }',
  },
  degrees: {
    min: -20,
    max: 40,
    format: { style: "unit", unit: "celsius" },
    written: '{ style: "unit", unit: "celsius" }',
  },
};
// the cells of the tank, from the bottom
const cells = Array.from({ length: 16 }, (_, index) => (index * 100) / 16);

export function Playground() {
  const [kind, setKind] = useState<(typeof names)[number]>("percent");
  const [share, setShare] = useState(60);
  const [on, setOn] = useState({ surface: true, label: true, value: true, warn: true, rtl: false });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const { min, max, format, written } = scales[kind];
  const value = Math.round(min + (share * (max - min)) / 100);
  const high = on.warn && share >= 80;
  const danger = high ? { background: "var(--ui-danger)" } : undefined;
  const words = (text: string) => (high ? `${text}, high` : text);
  // takes the surface off this meter only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Meter } from "@ordreth/hollow/meter";',
    on.surface && 'import "@ordreth/hollow/meter/meter.css";',
    "",
    on.rtl && '<div dir="rtl">',
    "<Meter.Root",
    `  value={${value}}`,
    min !== 0 && `  min={${min}}`,
    max !== 100 && `  max={${max}}`,
    written && `  format={${written}}`,
    !on.label && '  aria-label="Reading"',
    high && '  getAriaValueText={(text) => text + ", high"}',
    ">",
    on.label && "  <Meter.Label>Reading</Meter.Label>",
    on.value && (high ? '  <Meter.Value>{(text) => text + ", high"}</Meter.Value>' : "  <Meter.Value />"),
    "  <Meter.Track>",
    high ? '    <Meter.Indicator style={{ background: "var(--ui-danger)" }} />' : "    <Meter.Indicator />",
    "  </Meter.Track>",
    "</Meter.Root>",
    on.rtl && "</div>",
  ].filter((line) => line !== false && line !== undefined);

  return (
    <div className="playground">
      <div className="stage meter-stage">
        <div className="meter-tank" aria-hidden="true" data-high={high || undefined}>
          {cells.map((at) => (
            <i key={at} data-on={share > at || undefined} />
          ))}
        </div>
        <div className="meter-bench" dir={on.rtl ? "rtl" : "ltr"}>
          <Meter.Root
            {...bare}
            value={value}
            min={min}
            max={max}
            format={format}
            getAriaValueText={words}
            aria-label={on.label ? undefined : "Reading"}
          >
            {on.label && <Meter.Label {...bare}>Reading</Meter.Label>}
            {on.value && <Meter.Value {...bare}>{words}</Meter.Value>}
            <Meter.Track {...bare}>
              <Meter.Indicator {...bare} style={on.surface ? danger : undefined} />
            </Meter.Track>
          </Meter.Root>
          <Slider.Root value={share} onValueChange={(next) => setShare(Number(next))}>
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb aria-label="Amount" />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </div>
      </div>
      <div className="console">
        <Choice label="Scale" value={kind} options={names} onChange={setKind} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Label" on={on.label} onChange={toggle("label")} />
          <Toggle label="Value" on={on.value} onChange={toggle("value")} />
          <Toggle label="Warn when high" on={on.warn} onChange={toggle("warn")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.join("\n")}</Code>
    </div>
  );
}
