import { Shell } from "lucide-react";
import { useState } from "react";
import { Popover } from "../../popover";
import { CloseIcon } from "../../popover/icons";
import { springPopup } from "../../popover/motion";
import { Stage, usePosition } from "../ui/Stage";

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({
    surface: true,
    arrow: true,
    icons: true,
    motion: true,
    backdrop: false,
    hover: false,
  });
  // takes the surface off this one popover only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { Popover } from "@ordreth/hollow/popover";',
    on.surface && 'import "@ordreth/hollow/popover/popover.css";',
    on.icons && 'import { CloseIcon } from "@ordreth/hollow/popover/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/popover/motion";',
    "",
    "<Popover.Root>",
    `  <Popover.Trigger${on.hover ? " openOnHover" : ""}>Hold the shell</Popover.Trigger>`,
    `  <Popover.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}${on.backdrop ? " backdrop={{}}" : ""}>`,
    on.arrow && "    <Popover.Arrow />",
    "    <Popover.Title>A hollow window</Popover.Title>",
    "    <Popover.Description>It stays beside what opened it.</Popover.Description>",
    on.icons
      ? '    <Popover.Close aria-label="Close" icon={<CloseIcon />} />'
      : "    <Popover.Close>Close</Popover.Close>",
    "  </Popover.Content>",
    "</Popover.Root>",
  ];

  return (
    <Stage
      name="popover"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <Popover.Root>
          <Popover.Trigger {...bare} openOnHover={on.hover}>
            <Shell aria-hidden="true" />
            Hold the shell
          </Popover.Trigger>
          <Popover.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            {...(on.backdrop && { backdrop: {} })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            {on.arrow && <Popover.Arrow {...bare} />}
            <Popover.Title>A hollow window</Popover.Title>
            <Popover.Description>It stays beside what opened it.</Popover.Description>
            {on.icons ? (
              <Popover.Close {...bare} aria-label="Close" icon={<CloseIcon />} />
            ) : (
              <Popover.Close {...bare}>Close</Popover.Close>
            )}
          </Popover.Content>
        </Popover.Root>
      )}
    </Stage>
  );
}
