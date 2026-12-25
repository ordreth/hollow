import { useState } from "react";
import { NumberField } from "../../number-field";
import { MinusIcon, PlusIcon, ScrubIcon } from "../../number-field/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const locales = ["en-US", "pt-BR", "de-DE"] as const;
const styles = ["plain", "currency", "unit"] as const;
const steps = ["1", "5", "10", "25"] as const;
const currencies = { "en-US": "USD", "pt-BR": "BRL", "de-DE": "EUR" };
const cars = Array.from({ length: 100 }, (_, index) => index);

export function Playground() {
  const [locale, setLocale] = useState<(typeof locales)[number]>("pt-BR");
  const [style, setStyle] = useState<(typeof styles)[number]>("plain");
  const [step, setStep] = useState<(typeof steps)[number]>("1");
  const [on, setOn] = useState({
    surface: true,
    buttons: true,
    icons: true,
    scrub: true,
    readOnly: false,
    disabled: false,
  });
  const [value, setValue] = useState<number | null>(35);
  const toggle = (key: keyof typeof on) => (checked: boolean) => setOn({ ...on, [key]: checked });

  const format: Intl.NumberFormatOptions | undefined =
    style === "currency"
      ? { style, currency: currencies[locale] }
      : style === "unit"
        ? { style, unit: "kilometer" }
        : undefined;
  const written =
    style === "currency"
      ? `{ style: "currency", currency: "${currencies[locale]}" }`
      : style === "unit" && '{ style: "unit", unit: "kilometer" }';
  // takes the surface off this field only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const minus = on.icons ? " icon={<MinusIcon />}" : "";
  const plus = on.icons ? " icon={<PlusIcon />}" : "";
  const icons = [on.icons && on.buttons && "MinusIcon, PlusIcon", on.icons && on.scrub && "ScrubIcon"].filter(Boolean);
  const code = [
    'import { NumberField } from "@ordreth/hollow/number-field";',
    icons.length > 0 && `import { ${icons.join(", ")} } from "@ordreth/hollow/number-field/icons";`,
    on.surface && 'import "@ordreth/hollow/number-field/number-field.css";',
    "",
    "<NumberField.Root",
    on.scrub && '  id="cargo"',
    value !== null && `  defaultValue={${value}}`,
    "  min={0}",
    "  max={100}",
    step !== "1" && `  step={${step}}`,
    `  locale="${locale}"`,
    written && `  format={${written}}`,
    on.readOnly && "  readOnly",
    on.disabled && "  disabled",
    ">",
    on.scrub && "  <NumberField.ScrubArea>",
    on.scrub && '    <label htmlFor="cargo">↔ Cargo</label>',
    on.scrub && `    <NumberField.ScrubAreaCursor${on.icons ? " icon={<ScrubIcon />}" : ""} />`,
    on.scrub && "  </NumberField.ScrubArea>",
    "  <NumberField.Group>",
    on.buttons && `    <NumberField.Decrement aria-label="Less cargo"${minus} />`,
    `    <NumberField.Input${on.scrub ? "" : ' aria-label="Cargo"'} />`,
    on.buttons && `    <NumberField.Increment aria-label="More cargo"${plus} />`,
    "  </NumberField.Group>",
    "</NumberField.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage number-field-stage">
        <div className="number-field-ore" aria-hidden="true">
          {cars.map((car) => (
            <i key={car} data-on={(value !== null && car < value) || undefined} />
          ))}
        </div>
        <div className="number-field-bench">
          <NumberField.Root
            {...bare}
            id="number-field-cargo"
            value={value}
            onValueChange={setValue}
            min={0}
            max={100}
            step={Number(step)}
            locale={locale}
            format={format}
            readOnly={on.readOnly}
            disabled={on.disabled}
          >
            {on.scrub && (
              <NumberField.ScrubArea {...bare}>
                <label htmlFor="number-field-cargo">↔ Cargo</label>
                <NumberField.ScrubAreaCursor {...bare} icon={on.icons && <ScrubIcon />} />
              </NumberField.ScrubArea>
            )}
            <NumberField.Group {...bare}>
              {on.buttons && (
                <NumberField.Decrement {...bare} aria-label="Less cargo" icon={on.icons && <MinusIcon />} />
              )}
              <NumberField.Input {...bare} aria-label={on.scrub ? undefined : "Cargo"} />
              {on.buttons && (
                <NumberField.Increment {...bare} aria-label="More cargo" icon={on.icons && <PlusIcon />} />
              )}
            </NumberField.Group>
          </NumberField.Root>
        </div>
      </div>
      <div className="console">
        <Choice label="Locale" value={locale} options={locales} onChange={setLocale} />
        <Choice label="Written as" value={style} options={styles} onChange={setStyle} />
        <Choice label="Step" value={step} options={steps} onChange={setStep} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Buttons" on={on.buttons} onChange={toggle("buttons")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Scrub area" on={on.scrub} onChange={toggle("scrub")} />
          <Toggle label="Read only" on={on.readOnly} onChange={toggle("readOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
