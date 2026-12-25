import { Waves } from "lucide-react";
import { useState } from "react";
import { Tooltip } from "../../tooltip";
import { springPopup } from "../../tooltip/motion";
import { Stage, usePosition } from "../ui/Stage";

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, arrow: true, motion: true, disabled: false });
  // takes the surface off this one tooltip only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Tooltip } from "@ordreth/hollow/tooltip";',
    on.surface && 'import "@ordreth/hollow/tooltip/tooltip.css";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/tooltip/motion";',
    "",
    `<Tooltip.Root${on.disabled ? " disabled" : ""}>`,
    '  <Tooltip.Trigger aria-label="Make waves">',
    '    <Waves aria-hidden="true" />',
    "  </Tooltip.Trigger>",
    `  <Tooltip.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    on.arrow && "    <Tooltip.Arrow />",
    "    Make waves",
    "  </Tooltip.Content>",
    "</Tooltip.Root>",
  ];

  return (
    <Stage
      name="tooltip"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <Tooltip.Root disabled={on.disabled}>
          <Tooltip.Trigger {...bare} aria-label="Make waves">
            <Waves aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            {on.arrow && <Tooltip.Arrow {...bare} />}
            Make waves
          </Tooltip.Content>
        </Tooltip.Root>
      )}
    </Stage>
  );
}
