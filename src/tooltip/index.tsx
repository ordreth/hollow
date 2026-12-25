"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Tooltip as Base } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";

// Hover, focus, delays and dismissal come from Base UI. This file only names the parts: no styles and nothing
// optional may be imported here.
//
// A tooltip is for the eyes of a mouse or keyboard user. Base UI gives the popup no role, does not tie it to the
// trigger and does not open it on touch, and nothing is added here: name the trigger itself (text or aria-label),
// and keep what has to be read out of a tooltip.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

/** A button unless `render` says otherwise. Its name has to say what the tooltip says. */
function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="tooltip-trigger" {...props} />;
}

export type ContentProps = Base.Popup.Props &
  Pick<
    Base.Positioner.Props,
    | "side"
    | "align"
    | "sideOffset"
    | "alignOffset"
    | "arrowPadding"
    | "anchor"
    | "positionMethod"
    | "sticky"
    | "disableAnchorTracking"
    | "collisionAvoidance"
    | "collisionBoundary"
    | "collisionPadding"
  > &
  Pick<Base.Portal.Props, "container" | "keepMounted">;

function Content({
  side = "top",
  align = "center",
  sideOffset = 8,
  alignOffset,
  arrowPadding,
  anchor,
  positionMethod,
  sticky,
  disableAnchorTracking,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  container,
  keepMounted,
  ...props
}: ContentProps): ReactElement {
  return (
    <Base.Portal container={container} keepMounted={keepMounted}>
      <Base.Positioner
        data-part="tooltip-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        arrowPadding={arrowPadding}
        anchor={anchor}
        positionMethod={positionMethod}
        sticky={sticky}
        disableAnchorTracking={disableAnchorTracking}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
      >
        <Base.Popup data-part="tooltip-popup" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ArrowProps = Base.Arrow.Props;

/** Points at the trigger. Decorative; the surface draws it while it has no children. */
function Arrow(props: ArrowProps): ReactElement {
  return <Base.Arrow data-part="tooltip-arrow" {...props} />;
}

export type ViewportProps = Base.Viewport.Props;

/** For one tooltip shared by several triggers: keeps what was said while the new words arrive. */
function Viewport(props: ViewportProps): ReactElement {
  return <Base.Viewport data-part="tooltip-viewport" {...props} />;
}

export const Tooltip: {
  Provider: typeof Base.Provider;
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Arrow: typeof Arrow;
  Viewport: typeof Viewport;
  createHandle: typeof Base.createHandle;
} = {
  Provider: Base.Provider,
  Root: Base.Root,
  Trigger,
  Content,
  Arrow,
  Viewport,
  createHandle: Base.createHandle,
};
