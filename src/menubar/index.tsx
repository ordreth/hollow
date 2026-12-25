"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Menu as Base } from "@base-ui/react/menu";
import { Menubar as Bar } from "@base-ui/react/menubar";
import type { ReactElement } from "react";
import * as parts from "../internal/menu-parts";

// The one Tab stop, moving between menus, their keyboard and ARIA come from Base UI. This file only names the parts
// and places the slots: no styles and nothing optional here. The parts it has in common with DropdownMenu and
// ContextMenu are in internal/.

export type RootProps = Bar.Props;

/** The bar. Takes an `aria-label`. */
function Root(props: RootProps): ReactElement {
  return <Bar data-part="menubar-root" {...props} />;
}

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

/** The word in the bar that opens its menu. */
function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="menubar-trigger" {...props} />;
}

export type ContentProps = parts.ContentProps;

/** For a menu and for a submenu alike. */
function Content({
  // left to Base UI: under the bar for a menu, beside it for a submenu and for a vertical bar
  side,
  align = "start",
  sideOffset = 4,
  ...props
}: ContentProps): ReactElement {
  return <parts.Content slug="menubar" side={side} align={align} sideOffset={sideOffset} {...props} />;
}

export type ItemProps = parts.ItemProps;

function Item(props: ItemProps): ReactElement {
  return <parts.Item slug="menubar" {...props} />;
}

export type LinkItemProps = parts.LinkItemProps;

/** A real link: it opens in a new tab, and `render` takes the link of a router. */
function LinkItem(props: LinkItemProps): ReactElement {
  return <parts.LinkItem slug="menubar" {...props} />;
}

export type CheckboxItemProps = parts.CheckboxItemProps;

function CheckboxItem(props: CheckboxItemProps): ReactElement {
  return <parts.CheckboxItem slug="menubar" {...props} />;
}

export type RadioGroupProps<Value = unknown> = Base.RadioGroup.Props<Value>;

function RadioGroup<Value>(props: RadioGroupProps<Value>): ReactElement {
  return <Base.RadioGroup data-part="menubar-radio-group" {...props} />;
}

export type RadioItemProps = parts.RadioItemProps;

function RadioItem(props: RadioItemProps): ReactElement {
  return <parts.RadioItem slug="menubar" {...props} />;
}

export type SubmenuTriggerProps = parts.SubmenuTriggerProps;

function SubmenuTrigger(props: SubmenuTriggerProps): ReactElement {
  return <parts.SubmenuTrigger slug="menubar" {...props} />;
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="menubar-group" {...props} />;
}

export type GroupLabelProps = Base.GroupLabel.Props;

/** Names the Group or RadioGroup it is in. */
function GroupLabel(props: GroupLabelProps): ReactElement {
  return <Base.GroupLabel data-part="menubar-group-label" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="menubar-separator" {...props} />;
}

export const Menubar: {
  Root: typeof Root;
  Menu: typeof Base.Root;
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
  Root,
  Menu: Base.Root,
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
