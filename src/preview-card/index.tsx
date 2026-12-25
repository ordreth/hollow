"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { PreviewCard as Base } from "@base-ui/react/preview-card";
import type { ReactElement } from "react";

// Hover, focus, delays, dismissal and placement come from Base UI. This file only names the parts: no styles and
// nothing optional may be imported here.
//
// A preview card is extra, for a pointer that rests on a link or a keyboard that stops at it. Base UI gives the card
// no role, does not tie it to the link and does not open it on touch, and nothing is added here: whatever the card
// shows or does has to be on the page the link leads to.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

/** A link, unless `render` says otherwise. Give it an `href`: following it is how everyone gets the content. */
function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="preview-card-trigger" {...props} />;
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
  side = "bottom",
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
    <Base.Portal data-part="preview-card-portal" container={container} keepMounted={keepMounted}>
      <Base.Positioner
        data-part="preview-card-positioner"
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
        <Base.Popup data-part="preview-card-popup" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ArrowProps = Base.Arrow.Props;

/** Points at the link. Decorative; the surface draws it while it has no children. */
function Arrow(props: ArrowProps): ReactElement {
  return <Base.Arrow data-part="preview-card-arrow" {...props} />;
}

export type ViewportProps = Base.Viewport.Props;

/** For one card shared by several links: keeps what was there while the new content arrives. */
function Viewport(props: ViewportProps): ReactElement {
  return <Base.Viewport data-part="preview-card-viewport" {...props} />;
}

export const PreviewCard: {
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Arrow: typeof Arrow;
  Viewport: typeof Viewport;
  createHandle: typeof Base.createHandle;
} = {
  Root: Base.Root,
  Trigger,
  Content,
  Arrow,
  Viewport,
  createHandle: Base.createHandle,
};
