import { useState } from "react";
import { PreviewCard } from "../../preview-card";
import { springPopup } from "../../preview-card/motion";
import { Stage, usePosition } from "../ui/Stage";

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, arrow: true, motion: true });
  // takes the surface off this one card only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { PreviewCard } from "@ordreth/hollow/preview-card";',
    on.surface && 'import "@ordreth/hollow/preview-card/preview-card.css";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/preview-card/motion";',
    "",
    "<PreviewCard.Root>",
    '  <PreviewCard.Trigger href="/chart">The chart</PreviewCard.Trigger>',
    `  <PreviewCard.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    on.arrow && "    <PreviewCard.Arrow />",
    "    Depths and buoys, as of this morning.",
    "  </PreviewCard.Content>",
    "</PreviewCard.Root>",
  ];

  return (
    <Stage
      name="preview card"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <PreviewCard.Root>
          {/* a link drags by itself, which would fight the drag of the stage */}
          <PreviewCard.Trigger {...bare} href="#/preview-card" draggable={false}>
            The chart
          </PreviewCard.Trigger>
          <PreviewCard.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            {on.arrow && <PreviewCard.Arrow {...bare} />}
            Depths and buoys, as of this morning.
          </PreviewCard.Content>
        </PreviewCard.Root>
      )}
    </Stage>
  );
}
