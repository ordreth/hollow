"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Select as Base } from "@base-ui/react/select";
import type { ReactElement, ReactNode } from "react";

// Behaviour, focus and ARIA come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here.

export type LabelProps = Base.Label.Props;

function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="select-label" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** Sign that it opens. Decorative. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="select-trigger" {...props}>
      {children}
      {icon && <Base.Icon data-part="select-icon">{icon}</Base.Icon>}
    </Base.Trigger>
  );
}

export type ValueProps = Base.Value.Props;

function Value(props: ValueProps): ReactElement {
  return <Base.Value data-part="select-value" {...props} />;
}

export type ContentProps = Base.Popup.Props &
  Pick<
    Base.Positioner.Props,
    | "side"
    | "align"
    | "sideOffset"
    | "alignOffset"
    | "alignItemWithTrigger"
    | "anchor"
    | "positionMethod"
    | "sticky"
    | "disableAnchorTracking"
    | "collisionAvoidance"
    | "collisionBoundary"
    | "collisionPadding"
  > &
  Pick<Base.Portal.Props, "container">;

function Content({
  side = "bottom",
  align = "center",
  sideOffset = 4,
  alignOffset,
  alignItemWithTrigger = false,
  anchor,
  positionMethod,
  sticky,
  disableAnchorTracking,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  container,
  children,
  ...props
}: ContentProps): ReactElement {
  return (
    <Base.Portal container={container}>
      <Base.Positioner
        data-part="select-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        anchor={anchor}
        positionMethod={positionMethod}
        sticky={sticky}
        disableAnchorTracking={disableAnchorTracking}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
      >
        <Base.Popup data-part="select-popup" {...props}>
          <Base.List data-part="select-list">{children}</Base.List>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ItemProps = Base.Item.Props & {
  /** Before the text. Decorative: the text has to say it all. */
  leading?: ReactNode;
  /** Shown only while the item is selected. */
  indicator?: ReactNode;
};

function Item({ leading, indicator, children, ...props }: ItemProps): ReactElement {
  return (
    <Base.Item data-part="select-item" {...props}>
      {leading && (
        <span data-part="select-leading" aria-hidden="true">
          {leading}
        </span>
      )}
      <Base.ItemText data-part="select-item-text">{children}</Base.ItemText>
      {indicator && <Base.ItemIndicator data-part="select-indicator">{indicator}</Base.ItemIndicator>}
    </Base.Item>
  );
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="select-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="select-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="select-separator" {...props} />;
}

export const Select: {
  Root: typeof Base.Root;
  Label: typeof Label;
  Trigger: typeof Trigger;
  Value: typeof Value;
  Content: typeof Content;
  Item: typeof Item;
  Group: typeof Group;
  GroupLabel: typeof GroupLabel;
  Separator: typeof Separator;
} = { Root: Base.Root, Label, Trigger, Value, Content, Item, Group, GroupLabel, Separator };
