"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Menu as Base } from "@base-ui/react/menu";
import type { ReactElement, ReactNode } from "react";

// The parts of DropdownMenu, ContextMenu and Menubar that hold more than a name. All three are made of the parts of
// Base UI's menu, so only `data-part` differs: `slug` is the component's.

export type ContentProps = Base.Popup.Props &
  Pick<
    Base.Positioner.Props,
    | "side"
    | "align"
    | "sideOffset"
    | "alignOffset"
    | "anchor"
    | "positionMethod"
    | "sticky"
    | "disableAnchorTracking"
    | "collisionAvoidance"
    | "collisionBoundary"
    | "collisionPadding"
  > &
  Pick<Base.Portal.Props, "container" | "keepMounted">;

export function Content({
  slug,
  side,
  align,
  sideOffset,
  alignOffset,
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
}: ContentProps & { slug: string }): ReactElement {
  return (
    <Base.Portal container={container} keepMounted={keepMounted}>
      <Base.Positioner
        data-part={`${slug}-positioner`}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        positionMethod={positionMethod}
        sticky={sticky}
        disableAnchorTracking={disableAnchorTracking}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
      >
        <Base.Popup data-part={`${slug}-popup`} {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

type Leading = {
  /** Before the text. Decorative: the text has to say it all. */
  leading?: ReactNode;
};

const leadingSlot = (slug: string, leading: ReactNode) =>
  leading && (
    <span data-part={`${slug}-leading`} aria-hidden="true">
      {leading}
    </span>
  );

export type ItemProps = Base.Item.Props & Leading;

export function Item({ slug, leading, children, ...props }: ItemProps & { slug: string }): ReactElement {
  return (
    <Base.Item data-part={`${slug}-item`} {...props}>
      {leadingSlot(slug, leading)}
      {children}
    </Base.Item>
  );
}

export type LinkItemProps = Base.LinkItem.Props & Leading;

export function LinkItem({ slug, leading, children, ...props }: LinkItemProps & { slug: string }): ReactElement {
  return (
    <Base.LinkItem data-part={`${slug}-link-item`} {...props}>
      {leadingSlot(slug, leading)}
      {children}
    </Base.LinkItem>
  );
}

export type CheckboxItemProps = Base.CheckboxItem.Props &
  Leading & {
    /** Shown only while the item is checked. */
    indicator?: ReactNode;
  };

export function CheckboxItem({
  slug,
  leading,
  indicator,
  children,
  ...props
}: CheckboxItemProps & { slug: string }): ReactElement {
  return (
    <Base.CheckboxItem data-part={`${slug}-checkbox-item`} {...props}>
      {leadingSlot(slug, leading)}
      {children}
      {indicator && (
        <Base.CheckboxItemIndicator data-part={`${slug}-indicator`}>{indicator}</Base.CheckboxItemIndicator>
      )}
    </Base.CheckboxItem>
  );
}

export type RadioItemProps = Base.RadioItem.Props &
  Leading & {
    /** Shown only while the item is checked. */
    indicator?: ReactNode;
  };

export function RadioItem({
  slug,
  leading,
  indicator,
  children,
  ...props
}: RadioItemProps & { slug: string }): ReactElement {
  return (
    <Base.RadioItem data-part={`${slug}-radio-item`} {...props}>
      {leadingSlot(slug, leading)}
      {children}
      {indicator && <Base.RadioItemIndicator data-part={`${slug}-indicator`}>{indicator}</Base.RadioItemIndicator>}
    </Base.RadioItem>
  );
}

export type SubmenuTriggerProps = Base.SubmenuTrigger.Props &
  Leading & {
    /** Sign that it leads further. Decorative. */
    icon?: ReactNode;
  };

export function SubmenuTrigger({
  slug,
  leading,
  icon,
  children,
  ...props
}: SubmenuTriggerProps & { slug: string }): ReactElement {
  return (
    <Base.SubmenuTrigger data-part={`${slug}-submenu-trigger`} {...props}>
      {leadingSlot(slug, leading)}
      {children}
      {icon && (
        <span data-part={`${slug}-icon`} aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.SubmenuTrigger>
  );
}
