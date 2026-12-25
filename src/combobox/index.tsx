"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Combobox as Base } from "@base-ui/react/combobox";
import type { ReactElement, ReactNode } from "react";

// Behaviour, filtering, focus and ARIA come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here.

export type LabelProps = Base.Label.Props;

/** Names the trigger of a popup that holds its own Input. An Input in the page takes a <label>. */
function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="combobox-label" {...props} />;
}

export type InputGroupProps = Base.InputGroup.Props;

function InputGroup(props: InputGroupProps): ReactElement {
  return <Base.InputGroup data-part="combobox-input-group" {...props} />;
}

export type InputProps = Base.Input.Props;

function Input(props: InputProps): ReactElement {
  return <Base.Input data-part="combobox-input" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** Sign that it opens. Decorative. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="combobox-trigger" {...props}>
      {children}
      {icon && <Base.Icon data-part="combobox-icon">{icon}</Base.Icon>}
    </Base.Trigger>
  );
}

const decoration = (icon: ReactNode) =>
  icon && (
    <span data-part="combobox-icon" aria-hidden="true">
      {icon}
    </span>
  );

export type ClearProps = Base.Clear.Props & {
  /** What the button shows. Decorative: the button takes an aria-label. */
  icon?: ReactNode;
};

function Clear({ icon, children, ...props }: ClearProps): ReactElement {
  return (
    <Base.Clear data-part="combobox-clear" {...props}>
      {children}
      {decoration(icon)}
    </Base.Clear>
  );
}

export type ChipsProps = Base.Chips.Props;

function Chips(props: ChipsProps): ReactElement {
  return <Base.Chips data-part="combobox-chips" {...props} />;
}

export type ChipProps = Base.Chip.Props;

function Chip(props: ChipProps): ReactElement {
  return <Base.Chip data-part="combobox-chip" {...props} />;
}

export type ChipRemoveProps = Base.ChipRemove.Props & {
  /** What the button shows. Decorative: the button takes an aria-label. */
  icon?: ReactNode;
};

function ChipRemove({ icon, children, ...props }: ChipRemoveProps): ReactElement {
  return (
    <Base.ChipRemove data-part="combobox-chip-remove" {...props}>
      {children}
      {decoration(icon)}
    </Base.ChipRemove>
  );
}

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
  Pick<Base.Portal.Props, "container">;

function Content({
  side = "bottom",
  align = "start",
  sideOffset = 4,
  alignOffset,
  anchor,
  positionMethod,
  sticky,
  disableAnchorTracking,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  container,
  ...props
}: ContentProps): ReactElement {
  return (
    <Base.Portal container={container}>
      <Base.Positioner
        data-part="combobox-positioner"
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
        <Base.Popup data-part="combobox-popup" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ListProps = Base.List.Props;

function List(props: ListProps): ReactElement {
  return <Base.List data-part="combobox-list" {...props} />;
}

export type ItemProps = Base.Item.Props & {
  /** Before the text. Decorative: the text has to say it all. */
  leading?: ReactNode;
  /** Shown only while the item is selected. */
  indicator?: ReactNode;
};

function Item({ leading, indicator, children, ...props }: ItemProps): ReactElement {
  return (
    <Base.Item data-part="combobox-item" {...props}>
      {leading && (
        <span data-part="combobox-leading" aria-hidden="true">
          {leading}
        </span>
      )}
      {children}
      {indicator && <Base.ItemIndicator data-part="combobox-indicator">{indicator}</Base.ItemIndicator>}
    </Base.Item>
  );
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="combobox-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="combobox-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="combobox-separator" {...props} />;
}

export type EmptyProps = Base.Empty.Props;

/** Its children show while nothing matches. It stays in the DOM, so that the change is announced. */
function Empty(props: EmptyProps): ReactElement {
  return <Base.Empty data-part="combobox-empty" {...props} />;
}

export type StatusProps = Base.Status.Props;

/** A message that is announced when it changes: results on their way, or how many there are. */
function Status(props: StatusProps): ReactElement {
  return <Base.Status data-part="combobox-status" {...props} />;
}

export const Combobox: {
  Root: typeof Base.Root;
  Label: typeof Label;
  InputGroup: typeof InputGroup;
  Input: typeof Input;
  Trigger: typeof Trigger;
  Value: typeof Base.Value;
  Clear: typeof Clear;
  Chips: typeof Chips;
  Chip: typeof Chip;
  ChipRemove: typeof ChipRemove;
  Content: typeof Content;
  List: typeof List;
  Item: typeof Item;
  Group: typeof Group;
  GroupLabel: typeof GroupLabel;
  Collection: typeof Base.Collection;
  Separator: typeof Separator;
  Empty: typeof Empty;
  Status: typeof Status;
} = {
  Root: Base.Root,
  Label,
  InputGroup,
  Input,
  Trigger,
  Value: Base.Value,
  Clear,
  Chips,
  Chip,
  ChipRemove,
  Content,
  List,
  Item,
  Group,
  GroupLabel,
  Collection: Base.Collection,
  Separator,
  Empty,
  Status,
};
