import { useState } from "react";
import { Combobox } from "../../combobox";
import { CheckIcon, ChevronIcon, CloseIcon } from "../../combobox/icons";
import { springPopup } from "../../combobox/motion";
import { Stage, usePosition } from "../ui/Stage";
import { type Shell, shells } from "./shells";

export function Playground() {
  const position = usePosition("start");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, multiple: false, disabled: false });
  // takes the surface off this one combobox only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const close = on.icons ? <CloseIcon /> : "×";

  const code = [
    'import { Combobox } from "@ordreth/hollow/combobox";',
    on.surface && 'import "@ordreth/hollow/combobox/combobox.css";',
    on.icons && 'import { CheckIcon, ChevronIcon, CloseIcon } from "@ordreth/hollow/combobox/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/combobox/motion";',
    "",
    `<Combobox.Root items={shells}${on.multiple ? " multiple" : ""}${on.disabled ? " disabled" : ""}>`,
    "  <Combobox.InputGroup>",
    on.multiple && "    {/* the chips, as in “Several at once” */}",
    '    <Combobox.Input aria-label="Shell" />',
    on.icons
      ? '    <Combobox.Trigger aria-label="Open" icon={<ChevronIcon />} />'
      : '    <Combobox.Trigger aria-label="Open">▾</Combobox.Trigger>',
    "  </Combobox.InputGroup>",
    `  <Combobox.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    "    <Combobox.Empty>No shell by that name.</Combobox.Empty>",
    "    <Combobox.List>",
    "      {(shell) => (",
    `        <Combobox.Item key={shell.value} value={shell}${on.icons ? " indicator={<CheckIcon />}" : ""}>`,
    "          {shell.label}",
    "        </Combobox.Item>",
    "      )}",
    "    </Combobox.List>",
    "  </Combobox.Content>",
    "</Combobox.Root>",
  ];

  const input = <Combobox.Input {...bare} aria-label="Shell" placeholder="Type a shell" />;

  return (
    <Stage
      name="combobox"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <Combobox.Root
          // a new root when the value changes shape, from one object to a list
          key={String(on.multiple)}
          items={shells}
          multiple={on.multiple}
          disabled={on.disabled}
        >
          <Combobox.InputGroup {...bare}>
            {on.multiple ? (
              <Combobox.Chips {...bare}>
                <Combobox.Value>
                  {(chosen: Shell[]) =>
                    chosen.map((shell) => (
                      <Combobox.Chip key={shell.value} {...bare}>
                        {shell.label}
                        <Combobox.ChipRemove {...bare} aria-label={`Remove ${shell.label}`} icon={close} />
                      </Combobox.Chip>
                    ))
                  }
                </Combobox.Value>
                {input}
              </Combobox.Chips>
            ) : (
              input
            )}
            <Combobox.Trigger {...bare} aria-label="Open" icon={on.icons ? <ChevronIcon /> : "▾"} />
          </Combobox.InputGroup>
          <Combobox.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            <Combobox.Empty {...bare}>No shell by that name.</Combobox.Empty>
            <Combobox.List {...bare}>
              {(shell: Shell) => (
                <Combobox.Item key={shell.value} {...bare} value={shell} indicator={on.icons && <CheckIcon />}>
                  {shell.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Root>
      )}
    </Stage>
  );
}
