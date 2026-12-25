"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as Base } from "@base-ui/react/radio-group";
import type { ReactElement, ReactNode } from "react";

// The arrows, the choice, validation and submission come from Base UI. This file only names the parts and places
// the slot: no styles and nothing optional may be imported here.

export type RootProps<Value = unknown> = Base.Props<Value>;

function Root<Value>(props: RootProps<Value>): ReactElement {
  // the surface hangs on data-radio-group: a Fieldset that renders this puts its own data-part over ours
  return <Base<Value> data-radio-group="" data-part="radio-group-root" {...props} />;
}

export type ItemProps<Value = unknown> = Radio.Root.Props<Value> & {
  /** Your own mark in the chosen one. Decorative: the label says what is chosen. */
  indicator?: ReactNode;
};

function Item<Value>({ indicator, children, ...props }: ItemProps<Value>): ReactElement {
  return (
    // data-radio, for the same reason: a Tooltip.Trigger that renders this takes the data-part
    <Radio.Root<Value> data-radio="" data-part="radio-group-item" {...props}>
      <Radio.Indicator data-part="radio-group-indicator" aria-hidden="true">
        {indicator}
      </Radio.Indicator>
      {children}
    </Radio.Root>
  );
}

export const RadioGroup: {
  Root: typeof Root;
  Item: typeof Item;
} = { Root, Item };
