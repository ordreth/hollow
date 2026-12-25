"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import type { ReactElement, ReactNode } from "react";

// Behaviour, filtering, focus and ARIA come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here.

export type InputGroupProps = Base.InputGroup.Props;

function InputGroup(props: InputGroupProps): ReactElement {
  return <Base.InputGroup data-part="autocomplete-input-group" {...props} />;
}

export type InputProps = Base.Input.Props;

function Input(props: InputProps): ReactElement {
  return <Base.Input data-part="autocomplete-input" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** Sign that it opens. Decorative. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="autocomplete-trigger" {...props}>
      {children}
      {icon && <Base.Icon data-part="autocomplete-icon">{icon}</Base.Icon>}
    </Base.Trigger>
  );
}

export type ClearProps = Base.Clear.Props & {
  /** What the button shows. Decorative: the button takes an aria-label. */
  icon?: ReactNode;
};

function Clear({ icon, children, ...props }: ClearProps): ReactElement {
  return (
    <Base.Clear data-part="autocomplete-clear" {...props}>
      {children}
      {icon && (
        <span data-part="autocomplete-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Clear>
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
        data-part="autocomplete-positioner"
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
        <Base.Popup data-part="autocomplete-popup" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export type ListProps = Base.List.Props;

function List(props: ListProps): ReactElement {
  return <Base.List data-part="autocomplete-list" {...props} />;
}

export type ItemProps = Base.Item.Props & {
  /** Before the text. Decorative: the text has to say it all. */
  leading?: ReactNode;
};

function Item({ leading, children, ...props }: ItemProps): ReactElement {
  return (
    <Base.Item data-part="autocomplete-item" {...props}>
      {leading && (
        <span data-part="autocomplete-leading" aria-hidden="true">
          {leading}
        </span>
      )}
      {children}
    </Base.Item>
  );
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="autocomplete-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="autocomplete-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="autocomplete-separator" {...props} />;
}

export type EmptyProps = Base.Empty.Props;

/** Its children show while nothing matches. It stays in the DOM, so that the change is announced. */
function Empty(props: EmptyProps): ReactElement {
  return <Base.Empty data-part="autocomplete-empty" {...props} />;
}

export type StatusProps = Base.Status.Props;

/** A message that is announced when it changes: suggestions on their way, or how many there are. */
function Status(props: StatusProps): ReactElement {
  return <Base.Status data-part="autocomplete-status" {...props} />;
}

export const Autocomplete: {
  Root: typeof Base.Root;
  InputGroup: typeof InputGroup;
  Input: typeof Input;
  Trigger: typeof Trigger;
  Value: typeof Base.Value;
  Clear: typeof Clear;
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
  InputGroup,
  Input,
  Trigger,
  Value: Base.Value,
  Clear,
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
