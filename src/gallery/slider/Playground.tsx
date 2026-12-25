import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { Slider } from "../../slider";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const thumbs = ["one", "range"] as const;
const orientations = ["horizontal", "vertical"] as const;
const steps = ["1", "5", "10", "25"] as const;
const collisions = ["push", "swap", "none"] as const;
const ends = ["From", "To"];
// how many echoes come back: each bar is a slice of the line
const bars = Array.from({ length: 40 }, (_, index) => index * 2.5 + 1.25);

export function Playground() {
  const [kind, setKind] = useState<(typeof thumbs)[number]>("one");
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [step, setStep] = useState<(typeof steps)[number]>("1");
  const [collision, setCollision] = useState<(typeof collisions)[number]>("push");
  const [on, setOn] = useState({ surface: true, value: true, rtl: false, disabled: false });
  const [one, setOne] = useState(60);
  const [range, setRange] = useState<readonly number[]>([25, 75]);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const many = kind === "range";
  const vertical = orientation === "vertical";
  const [from = 0, to = 0] = many ? range : [0, one];
  // takes the surface off this slider only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const thumb = many
    ? ends.map((end, index) => `      <Slider.Thumb index={${index}} aria-label="${end}" />`)
    : ["      <Slider.Thumb />"];
  const slider = [
    "<Slider.Root",
    `  defaultValue={${many ? `[${range.join(", ")}]` : one}}`,
    step !== "1" && `  step={${step}}`,
    many && collision !== "push" && `  thumbCollisionBehavior="${collision}"`,
    vertical && '  orientation="vertical"',
    on.disabled && "  disabled",
    ">",
    "  <Slider.Label>Echo</Slider.Label>",
    on.value && "  <Slider.Value />",
    "  <Slider.Control>",
    "    <Slider.Track>",
    "      <Slider.Indicator />",
    ...thumb,
    "    </Slider.Track>",
    "  </Slider.Control>",
    "</Slider.Root>",
  ].filter((line) => line !== false);
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Slider } from "@ordreth/hollow/slider";',
    on.surface && 'import "@ordreth/hollow/slider/slider.css";',
    "",
    ...(on.rtl
      ? ['<DirectionProvider direction="rtl">', '  <div dir="rtl">', ...slider.map((line) => `    ${line}`)]
      : slider),
    on.rtl && "  </div>",
    on.rtl && "</DirectionProvider>",
  ];

  const parts = (
    <>
      <Slider.Label {...bare}>Echo</Slider.Label>
      {on.value && <Slider.Value {...bare} />}
      <Slider.Control {...bare}>
        <Slider.Track {...bare}>
          <Slider.Indicator {...bare} />
          {many ? (
            ends.map((end, index) => <Slider.Thumb {...bare} key={end} index={index} aria-label={end} />)
          ) : (
            <Slider.Thumb {...bare} />
          )}
        </Slider.Track>
      </Slider.Control>
    </>
  );
  const common = {
    ...bare,
    step: Number(step),
    orientation,
    disabled: on.disabled,
    thumbCollisionBehavior: collision,
  };

  return (
    <div className="playground">
      <div className="stage slider-stage">
        {/* the echo of what is chosen, lit between the thumbs or up to the one */}
        <div className="slider-echo" aria-hidden="true" dir={on.rtl ? "rtl" : "ltr"}>
          {bars.map((at) => (
            <i key={at} data-on={(at >= from && at <= to) || undefined} />
          ))}
        </div>
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="slider-bench" dir={on.rtl ? "rtl" : "ltr"}>
            {/* a range and a number are different sliders */}
            {many ? (
              <Slider.Root key="range" {...common} value={range} onValueChange={setRange}>
                {parts}
              </Slider.Root>
            ) : (
              <Slider.Root key="one" {...common} value={one} onValueChange={setOne}>
                {parts}
              </Slider.Root>
            )}
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <Choice label="Thumbs" value={kind} options={thumbs} onChange={setKind} />
        <Choice label="Orientation" value={orientation} options={orientations} onChange={setOrientation} />
        <Choice label="Step" value={step} options={steps} onChange={setStep} />
        <Choice label="Collision" value={collision} options={collisions} onChange={setCollision} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Value" on={on.value} onChange={toggle("value")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
