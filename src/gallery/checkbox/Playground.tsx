import { useState } from "react";
import { Checkbox } from "../../checkbox";
import { CheckIcon } from "../../checkbox/icons";
import { Field, Fieldset, Form } from "../../field";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const shapes = ["one box", "group", "group with a parent"] as const;
const modes = ["onSubmit", "onBlur", "onChange"] as const;
const supplies = ["Water", "Chalk", "Food"];

export function Playground() {
  const [shape, setShape] = useState<(typeof shapes)[number]>("one box");
  const [mode, setMode] = useState<(typeof modes)[number]>("onSubmit");
  const [on, setOn] = useState({ surface: true, sign: true, required: true, readOnly: false, disabled: false });
  const [checked, setChecked] = useState(false);
  const [taken, setTaken] = useState<string[]>([]);
  const [sent, setSent] = useState("");
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const single = shape === "one box";
  const parent = shape === "group with a parent";
  const mixed = parent && taken.length > 0 && taken.length < supplies.length;
  const ticked = single ? checked : parent ? taken.length === supplies.length : taken.length > 0;

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const sign = on.sign ? <CheckIcon /> : undefined;
  const box = { ...bare, indicator: sign, readOnly: on.readOnly };

  const item = (value: string, label: string, props: object) => (
    <Field.Item {...bare} key={label} className={value ? "checkbox-child" : undefined}>
      <Field.Label {...bare}>
        <Checkbox.Root {...box} {...props} />
        {label}
      </Field.Label>
    </Field.Item>
  );

  const flags = `${on.readOnly ? " readOnly" : ""}${on.sign ? " indicator={<CheckIcon />}" : ""}`;
  const validation = `${mode === "onSubmit" ? "" : ` validationMode="${mode}"`}${on.disabled ? " disabled" : ""}`;
  const rule = !single && on.required ? " validate={atLeastOne}" : "";
  const line = (indent: string, attributes: string, label: string) => [
    `${indent}<Field.Label>`,
    `${indent}  <Checkbox.Root${attributes}${flags} />`,
    `${indent}  ${label}`,
    `${indent}</Field.Label>`,
  ];
  const code = [
    'import { Checkbox } from "@ordreth/hollow/checkbox";',
    on.surface && 'import "@ordreth/hollow/checkbox/checkbox.css";',
    on.sign && 'import { CheckIcon } from "@ordreth/hollow/checkbox/icons";',
    `import { Field,${single ? "" : " Fieldset,"} Form } from "@ordreth/hollow/field";`,
    on.surface && 'import "@ordreth/hollow/field/field.css";',
    "",
    "<Form onFormSubmit={save}>",
    `  <Field.Root name="${single ? "helmet" : "supplies"}"${validation}${rule}>`,
    ...(single
      ? line("    ", on.required ? " required" : "", "I have a helmet")
      : [
          `    <Fieldset.Root render={<Checkbox.Group${parent ? " allValues={supplies}" : ""} value={taken} onValueChange={setTaken} />}>`,
          "      <Fieldset.Legend>Supplies</Fieldset.Legend>",
          ...(parent ? line("      ", " parent", "All supplies") : []),
          "      {supplies.map((name) => (",
          "        <Field.Item key={name}>",
          ...line("          ", " value={name}", "{name}"),
          "        </Field.Item>",
          "      ))}",
          "    </Fieldset.Root>",
        ]),
    "    <Field.Error />",
    "  </Field.Root>",
    '  <button type="submit">Send</button>',
    "</Form>",
  ];

  return (
    <div className="playground">
      <div className="stage checkbox-stage">
        {/* a new shape starts a new form */}
        <Form
          {...bare}
          key={shape}
          className="checkbox-card"
          onFormSubmit={(values) => {
            const value = single ? values.helmet : (values.supplies as string[]).join(", ");
            setSent(`Sent: ${value || "nothing"}`);
          }}
        >
          <Field.Root
            {...bare}
            name={single ? "helmet" : "supplies"}
            validationMode={mode}
            disabled={on.disabled}
            validate={
              !single && on.required ? (value) => ((value as string[]).length ? null : "Take something.") : undefined
            }
            render={(props, state) => (
              <div {...props}>
                {props.children}
                {/* what the box and its field know, as their parts carry it */}
                <ul className="checkbox-lamps" aria-hidden="true">
                  {Object.entries({
                    checked: ticked && !mixed,
                    unchecked: !ticked && !mixed,
                    indeterminate: mixed,
                    touched: state.touched,
                    dirty: state.dirty,
                    valid: state.valid === true,
                    invalid: state.valid === false,
                    disabled: state.disabled,
                  }).map(([name, lit]) => (
                    <li key={name} data-on={lit || undefined}>
                      data-{name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          >
            {single ? (
              <Field.Label {...bare}>
                <Checkbox.Root {...box} required={on.required} checked={checked} onCheckedChange={setChecked} />I have a
                helmet
              </Field.Label>
            ) : (
              <Fieldset.Root
                {...bare}
                render={
                  <Checkbox.Group allValues={parent ? supplies : undefined} value={taken} onValueChange={setTaken} />
                }
              >
                <Fieldset.Legend {...bare}>Supplies</Fieldset.Legend>
                {parent && item("", "All supplies", { parent: true })}
                {supplies.map((name) => item(parent ? name : "", name, { value: name }))}
              </Fieldset.Root>
            )}
            <Field.Error {...bare} />
          </Field.Root>
          <button type="submit">Send the list</button>
          <output>{sent}</output>
        </Form>
      </div>
      <div className="console">
        <Choice label="Shape" value={shape} options={shapes} onChange={setShape} />
        <Choice label="Validate" value={mode} options={modes} onChange={setMode} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icon" on={on.sign} onChange={toggle("sign")} />
          <Toggle label="Required" on={on.required} onChange={toggle("required")} />
          <Toggle label="Read only" on={on.readOnly} onChange={toggle("readOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
