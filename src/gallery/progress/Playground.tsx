import { useEffect, useState } from "react";
import { Button } from "../../button";
import { Progress } from "../../progress";
import { Slider } from "../../slider";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const counts = ["percent", "files", "megabytes"] as const;
const scales = {
  percent: { max: 100 },
  files: { max: 40, format: {} },
  megabytes: { max: 500, format: { style: "unit", unit: "megabyte" } },
} satisfies Record<(typeof counts)[number], { max: number; format?: Intl.NumberFormatOptions }>;
// the lamps of the gantry, one for every slice of the way
const lamps = Array.from({ length: 24 }, (_, index) => (index * 100) / 24);

export function Playground() {
  const [kind, setKind] = useState<(typeof counts)[number]>("percent");
  const [done, setDone] = useState(45);
  const [running, setRunning] = useState(false);
  const [on, setOn] = useState({ surface: true, label: true, value: true, unknown: false, rtl: false });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const busy = running && done < 100;
  useEffect(() => {
    if (!busy) return;
    const tick = setTimeout(() => setDone(Math.min(100, done + 5)), 120);
    return () => clearTimeout(tick);
  }, [busy, done]);

  const { max, format }: { max: number; format?: Intl.NumberFormatOptions } = scales[kind];
  const value = on.unknown ? null : Math.round((done * max) / 100);
  // takes the surface off this bar only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Progress } from "@ordreth/hollow/progress";',
    on.surface && 'import "@ordreth/hollow/progress/progress.css";',
    "",
    on.rtl && '<div dir="rtl">',
    "<Progress.Root",
    `  value={${value}}`,
    kind !== "percent" && `  max={${max}}`,
    kind === "files" && "  format={{}}",
    kind === "megabytes" && '  format={{ style: "unit", unit: "megabyte" }}',
    !on.label && '  aria-label="Cargo"',
    ">",
    on.label && "  <Progress.Label>Cargo</Progress.Label>",
    on.value && "  <Progress.Value />",
    "  <Progress.Track>",
    "    <Progress.Indicator />",
    "  </Progress.Track>",
    "</Progress.Root>",
    on.rtl && "</div>",
  ].filter((line) => line !== false);

  return (
    <div className="playground">
      <div className="stage progress-stage">
        <div className="progress-lamps" aria-hidden="true" dir={on.rtl ? "rtl" : "ltr"} data-unknown={on.unknown}>
          {lamps.map((at) => (
            <i key={at} data-on={(!on.unknown && done > at) || undefined} />
          ))}
        </div>
        <div className="progress-bench" dir={on.rtl ? "rtl" : "ltr"}>
          <Progress.Root {...bare} value={value} max={max} format={format} aria-label={on.label ? undefined : "Cargo"}>
            {on.label && <Progress.Label {...bare}>Cargo</Progress.Label>}
            {on.value && <Progress.Value {...bare} />}
            <Progress.Track {...bare}>
              <Progress.Indicator {...bare} />
            </Progress.Track>
          </Progress.Root>
          <Slider.Root value={done} onValueChange={(next) => setDone(Number(next))} disabled={on.unknown}>
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb aria-label="Done" />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
          <Button
            disabled={busy || on.unknown}
            focusableWhenDisabled
            onClick={() => {
              setDone(0);
              setRunning(true);
            }}
          >
            Load it all
          </Button>
        </div>
      </div>
      <div className="console">
        <Choice label="Counts in" value={kind} options={counts} onChange={setKind} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Label" on={on.label} onChange={toggle("label")} />
          <Toggle label="Value" on={on.value} onChange={toggle("value")} />
          <Toggle label="Not known" on={on.unknown} onChange={toggle("unknown")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.join("\n")}</Code>
    </div>
  );
}
