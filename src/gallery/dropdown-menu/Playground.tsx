import { Compass, Wind } from "lucide-react";
import { useState } from "react";
import { DropdownMenu } from "../../dropdown-menu";
import { CheckIcon, ChevronIcon, SubmenuIcon } from "../../dropdown-menu/icons";
import { springPopup } from "../../dropdown-menu/motion";
import { Stage, usePosition } from "../ui/Stage";

export function Playground() {
  const position = usePosition("start");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, disabled: false });
  // takes the surface off this one menu only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const spring = on.motion ? { render: springPopup } : {};

  const code = [
    'import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";',
    on.surface && 'import "@ordreth/hollow/dropdown-menu/dropdown-menu.css";',
    on.icons && 'import { CheckIcon, ChevronIcon, SubmenuIcon } from "@ordreth/hollow/dropdown-menu/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/dropdown-menu/motion";',
    "",
    `<DropdownMenu.Root${on.disabled ? " disabled" : ""}>`,
    `  <DropdownMenu.Trigger${on.icons ? " icon={<ChevronIcon />}" : ""}>Rigging</DropdownMenu.Trigger>`,
    `  <DropdownMenu.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    `    <DropdownMenu.Item${on.icons ? " leading={<Compass />}" : ""}>Take a bearing</DropdownMenu.Item>`,
    `    <DropdownMenu.CheckboxItem${on.icons ? " indicator={<CheckIcon />}" : ""}>Reef the sails</DropdownMenu.CheckboxItem>`,
    "    <DropdownMenu.Submenu>",
    `      <DropdownMenu.SubmenuTrigger${on.icons ? " icon={<SubmenuIcon />}" : ""}>Trim</DropdownMenu.SubmenuTrigger>`,
    `      <DropdownMenu.Content${on.motion ? " render={springPopup}" : ""}>`,
    "        <DropdownMenu.Item>Close hauled</DropdownMenu.Item>",
    "        <DropdownMenu.Item>Running free</DropdownMenu.Item>",
    "      </DropdownMenu.Content>",
    "    </DropdownMenu.Submenu>",
    "  </DropdownMenu.Content>",
    "</DropdownMenu.Root>",
  ];

  return (
    <Stage
      name="menu"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <DropdownMenu.Root disabled={on.disabled}>
          <DropdownMenu.Trigger {...bare} {...(on.icons && { icon: <ChevronIcon /> })}>
            Rigging
          </DropdownMenu.Trigger>
          <DropdownMenu.Content
            {...bare}
            {...spring}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            <DropdownMenu.Item {...bare} {...(on.icons && { leading: <Compass /> })}>
              Take a bearing
            </DropdownMenu.Item>
            <DropdownMenu.CheckboxItem {...bare} {...(on.icons && { indicator: <CheckIcon /> })}>
              Reef the sails
            </DropdownMenu.CheckboxItem>
            <DropdownMenu.Submenu>
              <DropdownMenu.SubmenuTrigger {...bare} {...(on.icons && { leading: <Wind />, icon: <SubmenuIcon /> })}>
                Trim
              </DropdownMenu.SubmenuTrigger>
              <DropdownMenu.Content {...bare} {...spring}>
                <DropdownMenu.Item {...bare}>Close hauled</DropdownMenu.Item>
                <DropdownMenu.Item {...bare}>Running free</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Submenu>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      )}
    </Stage>
  );
}
