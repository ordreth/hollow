import { type ReactNode, useState } from "react";
import { Combobox } from "../../combobox";
import { CheckIcon, ChevronIcon } from "../../combobox/icons";
import { Field, Form } from "../../field";
import { Select } from "../../select";
import "../../select/select.css";
import "../../combobox/combobox.css";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const controls = ["input", "textarea", "select", "combobox"] as const;
const modes = ["onSubmit", "onBlur", "onChange"] as const;
const caves = ["Lechuguilla", "Mammoth", "Postojna", "Waitomo"];

type Flags = { required: boolean; bare: object };

const controlCode: Record<(typeof controls)[number], (required: string) => string[]> = {
  input: (required) => [`    <Field.Input${required} />`],
  textarea: (required) => [`    <Field.Textarea${required} />`],
  select: (required) => [
    `    <Select.Root${required}>`,
    "      <Select.Trigger>",
    '        <Select.Value placeholder="Pick a cave" />',
    "      </Select.Trigger>",
    "      <Select.Content>{options}</Select.Content>",
    "    </Select.Root>",
  ],
  combobox: (required) => [
    `    <Combobox.Root items={caves}${required}>`,
    "      <Combobox.Input />",
    "      <Combobox.Content>{list}</Combobox.Content>",
    "    </Combobox.Root>",
  ],
};

function control(kind: (typeof controls)[number], { required, bare }: Flags): ReactNode {
  if (kind === "input") return <Field.Input {...bare} required={required} />;
  if (kind === "textarea") return <Field.Textarea {...bare} required={required} rows={3} />;
  if (kind === "select")
    return (
      <Select.Root required={required}>
        <Select.Trigger {...bare} icon={<ChevronIcon />}>
          <Select.Value placeholder="Pick a cave" />
        </Select.Trigger>
        <Select.Content {...bare}>
          {caves.map((cave) => (
            <Select.Item {...bare} key={cave} value={cave} indicator={<CheckIcon />}>
              {cave}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    );
  return (
    <Combobox.Root items={caves} required={required}>
      <Combobox.Input {...bare} placeholder="Type a cave" />
      <Combobox.Content {...bare}>
        <Combobox.Empty>No cave by that name.</Combobox.Empty>
        <Combobox.List>
          {(cave: string) => (
            <Combobox.Item {...bare} key={cave} value={cave} indicator={<CheckIcon />}>
              {cave}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

export function Playground() {
  const [kind, setKind] = useState<(typeof controls)[number]>("input");
  const [mode, setMode] = useState<(typeof modes)[number]>("onSubmit");
  const [on, setOn] = useState({ surface: true, description: true, required: true, disabled: false });
  const [sent, setSent] = useState("");
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off this field only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const required = on.required ? " required" : "";
  const label = kind === "select" ? "    <Field.Label nativeLabel={false} render={<div />}>" : "    <Field.Label>";
  const code = [
    'import { Field, Form } from "@ordreth/hollow/field";',
    on.surface && 'import "@ordreth/hollow/field/field.css";',
    kind === "select" && 'import { Select } from "@ordreth/hollow/select";',
    kind === "combobox" && 'import { Combobox } from "@ordreth/hollow/combobox";',
    "",
    "<Form onFormSubmit={save}>",
    `  <Field.Root name="cave"${mode === "onSubmit" ? "" : ` validationMode="${mode}"`}${on.disabled ? " disabled" : ""}>`,
    `${label}Favourite cave</Field.Label>`,
    ...controlCode[kind](required),
    on.description && "    <Field.Description>The one you would go back to.</Field.Description>",
    "    <Field.Error />",
    "  </Field.Root>",
    '  <button type="submit">Send</button>',
    "</Form>",
  ];

  return (
    <div className="playground">
      <div className="stage field-stage">
        {/* a new control starts a new form */}
        <Form<{ cave: string | null }>
          {...bare}
          key={kind}
          className="field-card"
          onFormSubmit={({ cave }) => setSent(cave ? `Sent: ${cave}` : "Sent, empty.")}
        >
          <Field.Root
            {...bare}
            name="cave"
            validationMode={mode}
            disabled={on.disabled}
            render={(props, state) => (
              <div {...props}>
                {props.children}
                {/* what the field knows, as its parts carry it */}
                <ul className="field-lamps" aria-hidden="true">
                  {Object.entries({
                    focused: state.focused,
                    filled: state.filled,
                    dirty: state.dirty,
                    touched: state.touched,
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
            <Field.Label {...bare} {...(kind === "select" && { nativeLabel: false, render: <div /> })}>
              Favourite cave
            </Field.Label>
            {control(kind, { required: on.required, bare })}
            {on.description && <Field.Description {...bare}>The one you would go back to.</Field.Description>}
            <Field.Error {...bare} />
          </Field.Root>
          <button type="submit">Send the answer</button>
          <output>{sent}</output>
        </Form>
      </div>
      <div className="console">
        <Choice label="Control" value={kind} options={controls} onChange={setKind} />
        <Choice label="Validate" value={mode} options={modes} onChange={setMode} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Description" on={on.description} onChange={toggle("description")} />
          <Toggle label="Required" on={on.required} onChange={toggle("required")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
