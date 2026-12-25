import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { Field, Form } from "../../field";
import { Switch } from "../../switch";
import { CheckIcon, CloseIcon } from "../../switch/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const modes = ["onSubmit", "onBlur", "onChange"] as const;

export function Playground() {
  const [mode, setMode] = useState<(typeof modes)[number]>("onSubmit");
  const [on, setOn] = useState({
    surface: true,
    signs: true,
    required: true,
    readOnly: false,
    disabled: false,
    rtl: false,
  });
  const [lit, setLit] = useState(false);
  const [sent, setSent] = useState("");
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const flags = `${on.required ? " required" : ""}${on.readOnly ? " readOnly" : ""}`;
  const validation = `${mode === "onSubmit" ? "" : ` validationMode="${mode}"`}${on.disabled ? " disabled" : ""}`;
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Field, Form } from "@ordreth/hollow/field";',
    'import { Switch } from "@ordreth/hollow/switch";',
    on.signs && 'import { CheckIcon, CloseIcon } from "@ordreth/hollow/switch/icons";',
    on.surface && 'import "@ordreth/hollow/field/field.css";',
    on.surface && 'import "@ordreth/hollow/switch/switch.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    "<Form onFormSubmit={save}>",
    `  <Field.Root name="lamp"${validation}>`,
    "    <Field.Label>",
    `      <Switch.Root checked={lit} onCheckedChange={setLit}${flags}>`,
    on.signs
      ? "        <Switch.Thumb>{lit ? <CheckIcon /> : <CloseIcon />}</Switch.Thumb>"
      : "        <Switch.Thumb />",
    "      </Switch.Root>",
    "      Cave lamp",
    "    </Field.Label>",
    "    <Field.Error />",
    "  </Field.Root>",
    '  <button type="submit">Send</button>',
    "</Form>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage switch-stage" data-lit={lit || undefined}>
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <Form<{ lamp: boolean }>
            {...bare}
            className="switch-card"
            dir={on.rtl ? "rtl" : "ltr"}
            onFormSubmit={({ lamp }) => setSent(`Sent: lamp ${lamp ? "on" : "off"}`)}
          >
            <div className="switch-lantern" aria-hidden="true" />
            <Field.Root
              {...bare}
              name="lamp"
              validationMode={mode}
              disabled={on.disabled}
              render={(props, state) => (
                <div {...props}>
                  {props.children}
                  {/* what the switch and its field know, as their parts carry it */}
                  <ul className="switch-lamps" aria-hidden="true">
                    {Object.entries({
                      checked: lit,
                      unchecked: !lit,
                      touched: state.touched,
                      dirty: state.dirty,
                      valid: state.valid === true,
                      invalid: state.valid === false,
                      disabled: state.disabled,
                    }).map(([name, shown]) => (
                      <li key={name} data-on={shown || undefined}>
                        data-{name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            >
              <Field.Label {...bare}>
                <Switch.Root
                  {...bare}
                  checked={lit}
                  onCheckedChange={setLit}
                  required={on.required}
                  readOnly={on.readOnly}
                >
                  <Switch.Thumb {...bare}>{on.signs && (lit ? <CheckIcon /> : <CloseIcon />)}</Switch.Thumb>
                </Switch.Root>
                Cave lamp
              </Field.Label>
              <Field.Error {...bare} />
            </Field.Root>
            <button type="submit">Send the setting</button>
            <output>{sent}</output>
          </Form>
        </DirectionProvider>
      </div>
      <div className="console">
        <Choice label="Validate" value={mode} options={modes} onChange={setMode} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.signs} onChange={toggle("signs")} />
          <Toggle label="Required" on={on.required} onChange={toggle("required")} />
          <Toggle label="Read only" on={on.readOnly} onChange={toggle("readOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
