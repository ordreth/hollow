import { useState } from "react";
import { Autocomplete } from "../../autocomplete";
import { ChevronIcon, CloseIcon } from "../../autocomplete/icons";
import { springPopup } from "../../autocomplete/motion";
import { Stage, usePosition } from "../ui/Stage";
import { trees } from "./trees";

export function Playground() {
  const position = usePosition("start");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, completion: false, disabled: false });
  // takes the surface off this one autocomplete only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Autocomplete } from "@ordreth/hollow/autocomplete";',
    on.surface && 'import "@ordreth/hollow/autocomplete/autocomplete.css";',
    on.icons && 'import { ChevronIcon, CloseIcon } from "@ordreth/hollow/autocomplete/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/autocomplete/motion";',
    "",
    `<Autocomplete.Root items={trees}${on.completion ? ' mode="both"' : ""}${on.disabled ? " disabled" : ""}>`,
    "  <Autocomplete.InputGroup>",
    '    <Autocomplete.Input aria-label="Tree" />',
    on.icons
      ? '    <Autocomplete.Clear aria-label="Clear the tree" icon={<CloseIcon />} />'
      : '    <Autocomplete.Clear aria-label="Clear the tree">×</Autocomplete.Clear>',
    on.icons
      ? '    <Autocomplete.Trigger aria-label="Show the trees" icon={<ChevronIcon />} />'
      : '    <Autocomplete.Trigger aria-label="Show the trees">▾</Autocomplete.Trigger>',
    "  </Autocomplete.InputGroup>",
    `  <Autocomplete.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    "    <Autocomplete.List>",
    "      {(tree) => (",
    "        <Autocomplete.Item key={tree} value={tree}>",
    "          {tree}",
    "        </Autocomplete.Item>",
    "      )}",
    "    </Autocomplete.List>",
    "  </Autocomplete.Content>",
    "</Autocomplete.Root>",
  ];

  return (
    <Stage
      name="autocomplete"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <Autocomplete.Root items={trees} mode={on.completion ? "both" : "list"} disabled={on.disabled}>
          <Autocomplete.InputGroup {...bare}>
            <Autocomplete.Input {...bare} aria-label="Tree" placeholder="Name a tree" />
            <Autocomplete.Clear {...bare} aria-label="Clear the tree" icon={on.icons ? <CloseIcon /> : "×"} />
            <Autocomplete.Trigger {...bare} aria-label="Show the trees" icon={on.icons ? <ChevronIcon /> : "▾"} />
          </Autocomplete.InputGroup>
          <Autocomplete.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            <Autocomplete.List {...bare}>
              {(tree: string) => (
                <Autocomplete.Item key={tree} {...bare} value={tree}>
                  {tree}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Root>
      )}
    </Stage>
  );
}
