"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { NavigationMenu as Base } from "@base-ui/react/navigation-menu";
import type { ReactElement, ReactNode } from "react";

// Hover, focus, the keyboard, placement, the change from one panel to the next and ARIA come from Base UI. This
// file only names the parts and places the slot: no styles and nothing optional may be imported here.

export type RootProps<Value = string> = Base.Root.Props<Value>;

/** A <nav>: give it an aria-label. Inside another one's Content it is a submenu, and a <div>. */
function Root<Value = string>({ orientation = "horizontal", ...props }: RootProps<Value>): ReactElement {
  return (
    <Base.Root
      data-part="navigation-menu-root"
      // Base UI says which way only to the keyboard; the surface has to know it too
      data-orientation={orientation}
      orientation={orientation}
      {...props}
    />
  );
}

export type ListProps = Base.List.Props;

function List(props: ListProps): ReactElement {
  return <Base.List data-part="navigation-menu-list" {...props} />;
}

export type ItemProps = Base.Item.Props;

function Item(props: ItemProps): ReactElement {
  return <Base.Item data-part="navigation-menu-item" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** A sign that there is a panel. Decorative. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="navigation-menu-trigger" {...props}>
      {children}
      {icon && <Base.Icon data-part="navigation-menu-icon">{icon}</Base.Icon>}
    </Base.Trigger>
  );
}

export type ContentProps = Base.Content.Props;

/** The panel of one Item, shown inside Popup. */
function Content(props: ContentProps): ReactElement {
  return <Base.Content data-part="navigation-menu-content" {...props} />;
}

export type PopupProps = Base.Popup.Props &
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

/** The one box every panel is shown in. It goes in Root, after List; children (an Arrow) lie on it. */
function Popup({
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
  children,
  ...props
}: PopupProps): ReactElement {
  return (
    <Base.Portal data-part="navigation-menu-portal" container={container} keepMounted={keepMounted}>
      {backdrop && <Base.Backdrop data-part="navigation-menu-backdrop" {...backdrop} />}
      <Base.Positioner
        data-part="navigation-menu-positioner"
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
        <Base.Popup data-part="navigation-menu-popup" {...props}>
          {children}
          <Base.Viewport data-part="navigation-menu-viewport" />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ArrowProps = Base.Arrow.Props;

/** Points at the trigger. Decorative; the surface draws it while it has no children. */
function Arrow(props: ArrowProps): ReactElement {
  return <Base.Arrow data-part="navigation-menu-arrow" {...props} />;
}

export type LinkProps = Base.Link.Props;

/** `active` marks the current page. It stays open when pressed unless `closeOnClick`. */
function Link(props: LinkProps): ReactElement {
  return <Base.Link data-part="navigation-menu-link" {...props} />;
}

export const NavigationMenu: {
  Root: typeof Root;
  List: typeof List;
  Item: typeof Item;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Popup: typeof Popup;
  Arrow: typeof Arrow;
  Link: typeof Link;
} = { Root, List, Item, Trigger, Content, Popup, Arrow, Link };
