import { Bell } from "lucide-react";
import { useState } from "react";
import { Button } from "../../button";
import { SpinnerIcon } from "../../button/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const looks = ["default", "primary", "quiet", "danger"] as const;
const sizes = ["medium", "small", "large"] as const;

export function Playground() {
  const [look, setLook] = useState<(typeof looks)[number]>("primary");
  const [size, setSize] = useState<(typeof sizes)[number]>("medium");
  const [on, setOn] = useState({
    surface: true,
    icons: true,
    iconOnly: false,
    disabled: false,
    focusable: false,
    pending: false,
  });
  const [presses, setPresses] = useState(0);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const disabled = on.disabled || on.pending;
  const focusable = on.focusable || on.pending;
  const label = on.pending ? "Working…" : "Knock";
  const sign = on.pending ? <SpinnerIcon /> : <Bell size="1em" />;
  const signCode = on.pending ? "<SpinnerIcon />" : "<Bell />";

  const attributes = [
    look !== "default" && `data-variant="${look}"`,
    size !== "medium" && `data-size="${size}"`,
    disabled && "disabled",
    focusable && "focusableWhenDisabled",
    on.pending && "aria-busy",
    on.iconOnly && 'aria-label="Knock"',
    on.iconOnly && (on.icons ? `icon={${signCode}}` : 'icon="✳"'),
    !on.iconOnly && on.icons && `leading={${signCode}}`,
  ].filter(Boolean);
  const code = [
    'import { Button } from "@ordreth/hollow/button";',
    on.surface && 'import "@ordreth/hollow/button/button.css";',
    on.icons && on.pending && 'import { SpinnerIcon } from "@ordreth/hollow/button/icons";',
    on.icons && !on.pending && 'import { Bell } from "lucide-react";',
    "",
    `<Button${attributes.map((attribute) => `\n  ${attribute}`).join("")}${attributes.length ? "\n" : ""}${on.iconOnly ? "/>" : `>\n  ${label}\n</Button>`}`,
  ];

  return (
    <div className="playground">
      <div className="stage button-stage">
        <Button
          // takes the surface off this one button only: gallery.css reverts whatever carries it
          {...(on.surface ? {} : { "data-bare": true })}
          {...(look !== "default" && { "data-variant": look })}
          {...(size !== "medium" && { "data-size": size })}
          disabled={disabled}
          focusableWhenDisabled={focusable}
          aria-busy={on.pending || undefined}
          {...(on.iconOnly
            ? { "aria-label": "Knock", icon: on.icons ? sign : "✳" }
            : { leading: on.icons && sign, children: label })}
          onClick={() => setPresses(presses + 1)}
        />
        <output>Knocked {presses}×</output>
      </div>
      <div className="console">
        <Choice label="Look" value={look} options={looks} onChange={setLook} />
        <Choice label="Size" value={size} options={sizes} onChange={setSize} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Only the sign" on={on.iconOnly} onChange={toggle("iconOnly")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
          <Toggle label="Focusable when disabled" on={on.focusable} onChange={toggle("focusable")} />
          <Toggle label="Pending" on={on.pending} onChange={toggle("pending")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
