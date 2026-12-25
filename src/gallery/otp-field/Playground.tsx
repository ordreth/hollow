import { Fragment, useState } from "react";
import { OTPField, type RootProps } from "../../otp-field";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const lengths = ["4", "6", "8"] as const;
const kinds = ["numeric", "alpha", "alphanumeric"] as const satisfies RootProps["validationType"][];

export function Playground() {
  const [length, setLength] = useState<(typeof lengths)[number]>("6");
  const [kind, setKind] = useState<(typeof kinds)[number]>("numeric");
  const [on, setOn] = useState({
    surface: true,
    halves: true,
    mask: false,
    readOnly: false,
    disabled: false,
  });
  const [value, setValue] = useState("31");
  const toggle = (key: keyof typeof on) => (checked: boolean) => setOn({ ...on, [key]: checked });

  const size = Number(length);
  const places = Array.from({ length: size }, (_, index) => index);
  // takes the surface off this field only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const open = value.length === size;

  const input = `<OTPField.Input aria-label={i ? \`Character \${i + 1} of ${size}\` : undefined} />`;
  const code = [
    on.halves && 'import { Fragment } from "react";',
    'import { OTPField } from "@ordreth/hollow/otp-field";',
    on.surface && 'import "@ordreth/hollow/otp-field/otp-field.css";',
    "",
    '<label htmlFor="code">Lock code</label>',
    "<OTPField.Root",
    '  id="code"',
    `  length={${size}}`,
    value !== "" && `  defaultValue="${value}"`,
    kind !== "numeric" && `  validationType="${kind}"`,
    on.mask && "  mask",
    on.readOnly && "  readOnly",
    on.disabled && "  disabled",
    ">",
    `  {Array.from({ length: ${size} }, (_, i) => (`,
    on.halves && "    <Fragment key={i}>",
    on.halves && `      {i === ${size / 2} && <OTPField.Separator />}`,
    on.halves ? `      ${input}` : `    ${input.replace("Input ", "Input key={i} ")}`,
    on.halves && "    </Fragment>",
    "  ))}",
    "</OTPField.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage otp-field-stage" data-open={open || undefined}>
        <div className="otp-field-lock" aria-hidden="true">
          <i />
          <b />
        </div>
        <label htmlFor="otp-field-lock">Lock code</label>
        {/* Base UI counts its boxes after they change: a new length is a new field */}
        <OTPField.Root
          key={size}
          {...bare}
          id="otp-field-lock"
          length={size}
          value={value}
          onValueChange={setValue}
          validationType={kind}
          mask={on.mask}
          readOnly={on.readOnly}
          disabled={on.disabled}
          autoComplete="off"
        >
          {places.map((place) => (
            <Fragment key={place}>
              {on.halves && place === size / 2 && <OTPField.Separator {...bare} />}
              <OTPField.Input
                {...bare}
                aria-label={place ? `Lock code, character ${place + 1} of ${size}` : undefined}
              />
            </Fragment>
          ))}
        </OTPField.Root>
        <output>{open ? "The lock gives way." : `${size - value.length} to go.`}</output>
      </div>
      <div className="console">
        {/* a shorter or a stricter field drops what no longer fits */}
        <Choice
          label="Boxes"
          value={length}
          options={lengths}
          onChange={(next) => {
            setLength(next);
            setValue(value.slice(0, Number(next)));
          }}
        />
        <Choice
          label="Takes"
          value={kind}
          options={kinds}
          onChange={(next) => {
            setKind(next);
            setValue("");
          }}
        />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Separator" on={on.halves} onChange={toggle("halves")} />
          <Toggle label="Masked" on={on.mask} onChange={toggle("mask")} />
          <Toggle label="Read only" on={on.readOnly} onChange={toggle("readOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
