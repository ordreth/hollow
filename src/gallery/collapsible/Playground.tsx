import { useState } from "react";
import { Collapsible } from "../../collapsible";
import { ChevronIcon } from "../../collapsible/icons";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

const strata = ["Topsoil and roots", "Broken limestone", "Clay, with a spring in it"];

export function Playground() {
  const [on, setOn] = useState({ surface: true, sign: true, disabled: false, found: false, kept: false });
  const [open, setOpen] = useState(false);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const flags = `${on.disabled ? " disabled" : ""} open={open} onOpenChange={setOpen}`;
  const panel = `${on.found ? " hiddenUntilFound" : ""}${on.kept ? " keepMounted" : ""}`;
  const code = [
    'import { Collapsible } from "@ordreth/hollow/collapsible";',
    on.surface && 'import "@ordreth/hollow/collapsible/collapsible.css";',
    on.sign && 'import { ChevronIcon } from "@ordreth/hollow/collapsible/icons";',
    "",
    `<Collapsible.Root${flags}>`,
    `  <Collapsible.Trigger${on.sign ? " icon={<ChevronIcon />}" : ""}>Dig down</Collapsible.Trigger>`,
    `  <Collapsible.Content${panel}>`,
    "    <Strata />",
    "  </Collapsible.Content>",
    "</Collapsible.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage collapsible-stage">
        <div className="collapsible-card">
          <Collapsible.Root {...bare} disabled={on.disabled} open={open} onOpenChange={setOpen}>
            <Collapsible.Trigger {...bare} icon={on.sign ? <ChevronIcon /> : undefined}>
              Dig down
            </Collapsible.Trigger>
            <Collapsible.Content {...bare} hiddenUntilFound={on.found} keepMounted={on.kept || on.found}>
              <ul className="collapsible-strata">
                {strata.map((layer) => (
                  <li key={layer}>{layer}</li>
                ))}
              </ul>
            </Collapsible.Content>
          </Collapsible.Root>
          {/* what the parts carry */}
          <ul className="collapsible-lamps" aria-hidden="true">
            {Object.entries({ "data-open": open, "data-closed": !open, "data-disabled": on.disabled }).map(
              ([name, lit]) => (
                <li key={name} data-on={lit || undefined}>
                  {name}
                </li>
              ),
            )}
          </ul>
          <output>{open ? "The ground is open." : "The ground is shut."}</output>
        </div>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icon" on={on.sign} onChange={toggle("sign")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
          <Toggle label="Keep mounted" on={on.kept} onChange={toggle("kept")} />
          <Toggle label="Find in page" on={on.found} onChange={toggle("found")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
