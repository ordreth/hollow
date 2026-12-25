"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { ContextMenu as Base } from "@base-ui/react/context-menu";
import type { ReactElement } from "react";
import * as parts from "../internal/menu-parts";

// Right click, long press, the placing at the pointer and the menu's keyboard come from Base UI. This file only names
// the parts and places the slots: no styles and nothing optional here. The parts it has in common with DropdownMenu
// are in internal/.

export type TriggerProps = Base.Trigger.Props;

/** The area that has the menu. A `<div>`, or whatever `render` makes of it. */
function Trigger(props: TriggerProps): ReactElement {
  // Shift+F10 and the menu key ask for the menu of what has the focus, and an area takes none by itself
  return <Base.Trigger data-part="context-menu-trigger" tabIndex={0} {...props} />;
}

// always fixed at the pointer: Base UI ignores `positionMethod` here
export type ContentProps = Omit<parts.ContentProps, "positionMethod">;

/** For the menu and for a submenu alike. It opens at the pointer, or beside the item of a submenu. */
function Content(props: ContentProps): ReactElement {
  return <parts.Content slug="context-menu" {...props} />;
}

export type ItemProps = parts.ItemProps;

function Item(props: ItemProps): ReactElement {
  return <parts.Item slug="context-menu" {...props} />;
}

export type LinkItemProps = parts.LinkItemProps;

/** A real link: it opens in a new tab, and `render` takes the link of a router. */
function LinkItem(props: LinkItemProps): ReactElement {
  return <parts.LinkItem slug="context-menu" {...props} />;
}

export type CheckboxItemProps = parts.CheckboxItemProps;

function CheckboxItem(props: CheckboxItemProps): ReactElement {
  return <parts.CheckboxItem slug="context-menu" {...props} />;
}

export type RadioGroupProps<Value = unknown> = Base.RadioGroup.Props<Value>;

function RadioGroup<Value>(props: RadioGroupProps<Value>): ReactElement {
  return <Base.RadioGroup data-part="context-menu-radio-group" {...props} />;
}

export type RadioItemProps = parts.RadioItemProps;

function RadioItem(props: RadioItemProps): ReactElement {
  return <parts.RadioItem slug="context-menu" {...props} />;
}

export type SubmenuTriggerProps = parts.SubmenuTriggerProps;

function SubmenuTrigger(props: SubmenuTriggerProps): ReactElement {
  return <parts.SubmenuTrigger slug="context-menu" {...props} />;
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="context-menu-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

/** Names the Group or RadioGroup it is in. */
function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="context-menu-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="context-menu-separator" {...props} />;
}

export const ContextMenu: {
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
};
