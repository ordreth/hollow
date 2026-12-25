"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Menu as Base } from "@base-ui/react/menu";
import type { ReactElement, ReactNode } from "react";
import * as parts from "../internal/menu-parts";

// Behaviour, focus, typeahead and ARIA come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here. The parts it has in common with ContextMenu are in internal/.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload> & {
  /** Sign that it opens. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

function Trigger<Payload>({ icon, children, ...props }: TriggerProps<Payload>): ReactElement {
  return (
    <Base.Trigger data-part="dropdown-menu-trigger" {...props}>
      {children}
      {icon && (
        <span data-part="dropdown-menu-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Trigger>
  );
}

export type ContentProps = parts.ContentProps;

/** For the menu and for a submenu alike. */
function Content({
  // left to Base UI: under a trigger for a menu, beside it for a submenu
  side,
  align = "start",
  sideOffset = 4,
  ...props
}: ContentProps): ReactElement {
  return <parts.Content slug="dropdown-menu" side={side} align={align} sideOffset={sideOffset} {...props} />;
}

export type ItemProps = parts.ItemProps;

function Item(props: ItemProps): ReactElement {
  return <parts.Item slug="dropdown-menu" {...props} />;
}

export type LinkItemProps = parts.LinkItemProps;

/** A real link: it opens in a new tab, and `render` takes the link of a router. */
function LinkItem(props: LinkItemProps): ReactElement {
  return <parts.LinkItem slug="dropdown-menu" {...props} />;
}

export type CheckboxItemProps = parts.CheckboxItemProps;

function CheckboxItem(props: CheckboxItemProps): ReactElement {
  return <parts.CheckboxItem slug="dropdown-menu" {...props} />;
}

export type RadioGroupProps<Value = unknown> = Base.RadioGroup.Props<Value>;

function RadioGroup<Value>(props: RadioGroupProps<Value>): ReactElement {
  return <Base.RadioGroup data-part="dropdown-menu-radio-group" {...props} />;
}

export type RadioItemProps = parts.RadioItemProps;

function RadioItem(props: RadioItemProps): ReactElement {
  return <parts.RadioItem slug="dropdown-menu" {...props} />;
}

export type SubmenuTriggerProps = parts.SubmenuTriggerProps;

function SubmenuTrigger(props: SubmenuTriggerProps): ReactElement {
  return <parts.SubmenuTrigger slug="dropdown-menu" {...props} />;
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="dropdown-menu-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

/** Names the Group or RadioGroup it is in. */
function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="dropdown-menu-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="dropdown-menu-separator" {...props} />;
}

export const DropdownMenu: {
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Item: typeof Item;
  LinkItem: typeof LinkItem;
  CheckboxItem: typeof CheckboxItem;
  RadioGroup: typeof RadioGroup;
  RadioItem: typeof RadioItem;
  Group: typeof Group;
  GroupLabel: typeof GroupLabel;
  Separator: typeof Separator;
  Submenu: typeof Base.SubmenuRoot;
  SubmenuTrigger: typeof SubmenuTrigger;
  createHandle: typeof Base.createHandle;
} = {
  Root: Base.Root,
  Trigger,
  Content,
  Item,
  LinkItem,
  CheckboxItem,
  RadioGroup,
  RadioItem,
  Group,
  GroupLabel,
  Separator,
  Submenu: Base.SubmenuRoot,
  SubmenuTrigger,
  createHandle: Base.createHandle,
};
