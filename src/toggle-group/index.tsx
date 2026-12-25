"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as Base } from "@base-ui/react/toggle-group";
import type { ReactElement } from "react";

// Which are pressed, the arrows and ARIA come from Base UI. This file only names the parts: no styles and nothing
// optional may be imported here.

export type RootProps<Value extends string = string> = Base.Props<Value>;

function Root<Value extends string>(props: RootProps<Value>): ReactElement {
  // the surface hangs on data-toggle-group: a Fieldset that renders this puts its own data-part over ours
  return <Base<Value> data-toggle-group="" data-part="toggle-group-root" {...props} />;
}

/** `value` is how the group knows this one: without it Base UI makes one up, which no `value` of the Root matches. */
export type ItemProps<Value extends string = string> = Toggle.Props<Value> & { value: Value };

function Item<Value extends string>(props: ItemProps<Value>): ReactElement {
  // data-toggle-group-item, for the same reason: a Tooltip.Trigger that renders this takes the data-part
  return <Toggle<Value> data-toggle-group-item="" data-part="toggle-group-item" {...props} />;
}

export const ToggleGroup: {
  Root: typeof Root;
  Item: typeof Item;
} = { Root, Item };
