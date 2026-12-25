import { Droplets, Flower2 } from "lucide-react";
import { useState } from "react";
import { ContextMenu } from "../../context-menu";
import { CheckIcon, SubmenuIcon } from "../../context-menu/icons";
import { springPopup } from "../../context-menu/motion";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

export function Playground() {
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, disabled: false, loop: true });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });
  const [at, setAt] = useState("");

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const spring = on.motion ? { render: springPopup } : {};
  const rendered = on.motion ? " render={springPopup}" : "";

  const icons = on.icons ? "CheckIcon, SubmenuIcon" : "";
  const code = [
    'import { ContextMenu } from "@ordreth/hollow/context-menu";',
    on.surface && 'import "@ordreth/hollow/context-menu/context-menu.css";',
    on.icons && `import { ${icons} } from "@ordreth/hollow/context-menu/icons";`,
    on.motion && 'import { springPopup } from "@ordreth/hollow/context-menu/motion";',
    "",
    `<ContextMenu.Root${on.disabled ? " disabled" : ""}${on.loop ? "" : " loopFocus={false}"}>`,
    '  <ContextMenu.Trigger role="group" aria-label="Window box">Window box</ContextMenu.Trigger>',
    `  <ContextMenu.Content aria-label="Window box actions"${rendered}>`,
    `    <ContextMenu.Item${on.icons ? " leading={<Droplets />}" : ""}>Water it</ContextMenu.Item>`,
    `    <ContextMenu.CheckboxItem${on.icons ? " indicator={<CheckIcon />}" : ""}>Feed weekly</ContextMenu.CheckboxItem>`,
    "    <ContextMenu.Submenu>",
    `      <ContextMenu.SubmenuTrigger${on.icons ? " icon={<SubmenuIcon />}" : ""}>Plant</ContextMenu.SubmenuTrigger>`,
    `      <ContextMenu.Content${rendered}>`,
    "        <ContextMenu.Item>Nasturtium</ContextMenu.Item>",
    "        <ContextMenu.Item>Thyme</ContextMenu.Item>",
    "      </ContextMenu.Content>",
    "    </ContextMenu.Submenu>",
    "  </ContextMenu.Content>",
    "</ContextMenu.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage context-menu-stage">
        <div className="bench">
          <ContextMenu.Root
            disabled={on.disabled}
            loopFocus={on.loop}
            onOpenChange={(open, details) => setAt(open ? `open (${details.reason})` : `closed (${details.reason})`)}
          >
            <ContextMenu.Trigger {...bare} className="plot" role="group" aria-label="Window box">
              <b aria-hidden="true">🪴</b>
              Window box
            </ContextMenu.Trigger>
            <ContextMenu.Content {...bare} {...spring} aria-label="Window box actions">
              <ContextMenu.Item {...bare} {...(on.icons && { leading: <Droplets /> })}>
                Water it
              </ContextMenu.Item>
              <ContextMenu.CheckboxItem {...bare} {...(on.icons && { indicator: <CheckIcon /> })}>
                Feed weekly
              </ContextMenu.CheckboxItem>
              <ContextMenu.Submenu>
                <ContextMenu.SubmenuTrigger
                  {...bare}
                  {...(on.icons && { leading: <Flower2 />, icon: <SubmenuIcon /> })}
                >
                  Plant
                </ContextMenu.SubmenuTrigger>
                <ContextMenu.Content {...bare} {...spring}>
                  <ContextMenu.Item {...bare}>Nasturtium</ContextMenu.Item>
                  <ContextMenu.Item {...bare}>Thyme</ContextMenu.Item>
                </ContextMenu.Content>
              </ContextMenu.Submenu>
            </ContextMenu.Content>
          </ContextMenu.Root>
          <output>{at || "Not asked for yet"}</output>
        </div>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Motion" on={on.motion} onChange={toggle("motion")} />
          <Toggle label="Loop focus" on={on.loop} onChange={toggle("loop")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
