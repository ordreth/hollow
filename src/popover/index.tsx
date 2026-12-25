"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Popover as Base } from "@base-ui/react/popover";
import type { ReactElement, ReactNode } from "react";

// Focus, dismissal, hover, placement and ARIA come from Base UI. This file only names the parts and places the
// slots: no styles and nothing optional may be imported here.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="popover-trigger" {...props} />;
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
  Pick<Base.Portal.Props, "container" | "keepMounted"> & {
    /** Props of a layer behind the popup, which dims the page. There is none unless this is given. */
    backdrop?: Base.Backdrop.Props;
  };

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
  backdrop,
  ...props
}: ContentProps): ReactElement {
  return (
    <Base.Portal data-part="popover-portal" container={container} keepMounted={keepMounted}>
      {backdrop && <Base.Backdrop data-part="popover-backdrop" {...backdrop} />}
      <Base.Positioner
        data-part="popover-positioner"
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
        <Base.Popup data-part="popover-popup" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ArrowProps = Base.Arrow.Props;

/** Points at the trigger. Decorative; the surface draws it while it has no children. */
function Arrow(props: ArrowProps): ReactElement {
  return <Base.Arrow data-part="popover-arrow" {...props} />;
}

export type TitleProps = Base.Title.Props;

/** Names the popover. Without one, give Content an aria-label. */
function Title(props: TitleProps): ReactElement {
  return <Base.Title data-part="popover-title" {...props} />;
}

export type DescriptionProps = Base.Description.Props;

/** Read out after the name when the popover takes the focus. */
function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="popover-description" {...props} />;
}

export type CloseProps = Base.Close.Props & {
  /** A sign for the button. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

function Close({ icon, children, ...props }: CloseProps): ReactElement {
  return (
    <Base.Close data-part="popover-close" data-icon-only={icon && !children ? "" : undefined} {...props}>
      {children}
      {icon && (
        <span data-part="popover-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Close>
  );
}

export type ViewportProps = Base.Viewport.Props;

/** For one popover shared by several triggers: keeps what was there while the new content arrives. */
function Viewport(props: ViewportProps): ReactElement {
  return <Base.Viewport data-part="popover-viewport" {...props} />;
}

export const Popover: {
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Arrow: typeof Arrow;
  Title: typeof Title;
  Description: typeof Description;
  Close: typeof Close;
  Viewport: typeof Viewport;
  createHandle: typeof Base.createHandle;
} = {
  Root: Base.Root,
  Trigger,
  Content,
  Arrow,
  Title,
  Description,
  Close,
  Viewport,
  createHandle: Base.createHandle,
};
