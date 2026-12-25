import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { Field, Fieldset, Form } from "../../field";
import { RadioGroup } from "../../radio-group";
import { CheckIcon } from "../../radio-group/icons";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

// how far down each rope reaches, as a share of the shaft
const ropes = { "10 metres": 18, "30 metres": 52, "60 metres": 96 };
type Rope = keyof typeof ropes;

export function Playground() {
  const [rope, setRope] = useState<Rope | null>(null);
  const [on, setOn] = useState({
    surface: true,
    mark: false,
    row: false,
    required: true,
    readOnly: false,
    disabled: false,
    rtl: false,
  });
  const [sent, setSent] = useState("");
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Field, Fieldset } from "@ordreth/hollow/field";',
    'import { RadioGroup } from "@ordreth/hollow/radio-group";',
    on.mark && 'import { CheckIcon } from "@ordreth/hollow/radio-group/icons";',
    on.surface && 'import "@ordreth/hollow/field/field.css";',
    on.surface && 'import "@ordreth/hollow/radio-group/radio-group.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    `<Field.Root name="rope"${on.disabled ? " disabled" : ""}>`,
    `  <Fieldset.Root render={<RadioGroup.Root${on.required ? " required" : ""}${on.readOnly ? " readOnly" : ""}${
      on.row ? ' style={{ flexDirection: "row" }}' : ""
    } />}>`,
    "    <Fieldset.Legend>Rope</Fieldset.Legend>",
    ...Object.keys(ropes).flatMap((name) => [
      "    <Field.Item>",
      "      <Field.Label>",
      `        <RadioGroup.Item value="${name}"${on.mark ? " indicator={<CheckIcon />}" : ""} />`,
      `        ${name}`,
      "      </Field.Label>",
      "    </Field.Item>",
    ]),
    "  </Fieldset.Root>",
    "  <Field.Error />",
    "</Field.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage radio-stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="radio-scene" dir={on.rtl ? "rtl" : "ltr"}>
            <Form<{ rope: string | null }>
              {...bare}
              className="radio-card"
              onFormSubmit={(values) => setSent(values.rope ? `Packed: ${values.rope}` : "Packed, no rope.")}
            >
              <Field.Root {...bare} name="rope" disabled={on.disabled}>
                <Fieldset.Root
                  {...bare}
                  render={
                    <RadioGroup.Root<Rope | null>
                      value={rope}
                      onValueChange={setRope}
                      required={on.required}
                      readOnly={on.readOnly}
                      {...(on.row && { className: "radio-row" })}
                    />
                  }
                >
                  <Fieldset.Legend {...bare}>Rope</Fieldset.Legend>
                  {Object.keys(ropes).map((name) => (
                    <Field.Item {...bare} key={name}>
                      <Field.Label {...bare}>
                        <RadioGroup.Item {...bare} value={name} indicator={on.mark && <CheckIcon strokeWidth={3} />} />
                        {/* the playground can turn these around, and they are not in a right-to-left language */}
                        <bdi>{name}</bdi>
                      </Field.Label>
                    </Field.Item>
                  ))}
                </Fieldset.Root>
                <Field.Error {...bare} />
              </Field.Root>
              <button type="submit">Pack the bag</button>
              <output>{sent}</output>
            </Form>
            <div className="radio-shaft" aria-hidden="true">
              <span data-tied={rope ? "" : undefined} style={{ height: `${rope ? ropes[rope] : 0}%` }} />
            </div>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers, looks and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Own mark" on={on.mark} onChange={toggle("mark")} />
          <Toggle label="In a row" on={on.row} onChange={toggle("row")} />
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
