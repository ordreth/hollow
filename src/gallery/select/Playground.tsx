import { useState } from "react";
import { Select } from "../../select";
import { CheckIcon, ChevronIcon } from "../../select/icons";
import { springPopup } from "../../select/motion";
import { Stage, usePosition } from "../ui/Stage";
import { shells } from "./shells";

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, multiple: false, disabled: false });
  // takes the surface off this one select only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Select } from "@ordreth/hollow/select";',
    on.surface && 'import "@ordreth/hollow/select/select.css";',
    on.icons && 'import { CheckIcon, ChevronIcon } from "@ordreth/hollow/select/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/select/motion";',
    "",
    `<Select.Root${on.multiple ? " multiple" : ""}${on.disabled ? " disabled" : ""}>`,
    `  <Select.Trigger${on.icons ? " icon={<ChevronIcon />}" : ""}>`,
    "    <Select.Value />",
    "  </Select.Trigger>",
    `  <Select.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    `    <Select.Item value="nautilus"${on.icons ? " indicator={<CheckIcon />}" : ""}>Nautilus</Select.Item>`,
    "  </Select.Content>",
    "</Select.Root>",
  ];

  return (
    <Stage
      name="select"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <Select.Root
          // a new root when the value changes shape, from one string to a list
          key={String(on.multiple)}
          items={shells}
          multiple={on.multiple}
          disabled={on.disabled}
          {...(!on.multiple && { defaultValue: "nautilus" })}
        >
          <Select.Trigger {...bare} aria-label="Shell" icon={on.icons && <ChevronIcon />}>
            <Select.Value {...bare} placeholder="None" />
          </Select.Trigger>
          <Select.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            {shells.map((shell) => (
              <Select.Item key={shell.value} {...bare} value={shell.value} indicator={on.icons && <CheckIcon />}>
                {shell.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
      )}
    </Stage>
  );
}
