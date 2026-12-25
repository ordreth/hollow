import { useState } from "react";
import { PasswordField } from "../../password-field";
import { HideIcon, ShowIcon } from "../../password-field/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const purposes = ["current-password", "new-password", "off"] as const;
const crystals = Array.from({ length: 32 }, (_, index) => index);

export function Playground() {
  const [purpose, setPurpose] = useState<(typeof purposes)[number]>("current-password");
  const [on, setOn] = useState({ surface: true, icons: true, readOnly: false, disabled: false });
  const [revealed, setRevealed] = useState(false);
  // how long it is, never what it is
  const [length, setLength] = useState(0);
  const toggle = (key: keyof typeof on) => (checked: boolean) => setOn({ ...on, [key]: checked });
  // takes the surface off this field only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { PasswordField } from "@ordreth/hollow/password-field";',
    on.icons && 'import { HideIcon, ShowIcon } from "@ordreth/hollow/password-field/icons";',
    on.surface && 'import "@ordreth/hollow/password-field/password-field.css";',
    "",
    `<PasswordField.Root${revealed ? " defaultRevealed" : ""}${on.disabled ? " disabled" : ""}>`,
    "  <PasswordField.Group>",
    "    <PasswordField.Input",
    '      aria-label="Vault password"',
    purpose !== "current-password" && `      autoComplete="${purpose}"`,
    on.readOnly && "      readOnly",
    "    />",
    "    <PasswordField.Toggle",
    '      aria-label="Show the vault password"',
    on.icons && "      icon={<ShowIcon />}",
    on.icons && "      revealedIcon={<HideIcon />}",
    "    />",
    "  </PasswordField.Group>",
    "</PasswordField.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage password-field-stage" data-lit={revealed || undefined}>
        <div className="password-field-vein" aria-hidden="true">
          {crystals.map((crystal) => (
            <i key={crystal} data-on={crystal < length || undefined} />
          ))}
        </div>
        {/* a form, so that the browser treats it as one that signs in; it goes nowhere */}
        <form className="password-field-bench" onSubmit={(event) => event.preventDefault()}>
          <PasswordField.Root revealed={revealed} onRevealedChange={setRevealed} disabled={on.disabled}>
            <PasswordField.Group {...bare}>
              <PasswordField.Input
                {...bare}
                aria-label="Vault password"
                autoComplete={purpose}
                readOnly={on.readOnly}
                onValueChange={(value) => setLength(value.length)}
              />
              <PasswordField.Toggle
                {...bare}
                aria-label="Show the vault password"
                icon={on.icons && <ShowIcon />}
                revealedIcon={on.icons && <HideIcon />}
              />
            </PasswordField.Group>
          </PasswordField.Root>
          <output>{length === 1 ? "1 character" : `${length} characters`}</output>
        </form>
      </div>
      <div className="console">
        <Choice label="autoComplete" value={purpose} options={purposes} onChange={setPurpose} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Revealed" on={revealed} onChange={setRevealed} />
          <Toggle label="Read only" on={on.readOnly} onChange={toggle("readOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
