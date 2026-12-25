"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Checkbox as Base } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group";
import type { ReactElement, ReactNode } from "react";

// Ticking, the mixed state, the parent of a group, validation and submission come from Base UI. This file only
// names the parts and places the slot: no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props & {
  /** The sign in a ticked box. Decorative. checkbox.css draws a tick without one, and a dash in a mixed box. */
  indicator?: ReactNode;
};

function Root({ indicator, children, ...props }: RootProps): ReactElement {
  return (
    // the surface hangs on data-checkbox: a trigger that renders this puts its own data-part over ours
    <Base.Root data-checkbox="" data-part="checkbox-root" {...props}>
      {/* there while the box is ticked or mixed, with or without a sign: a stylesheet has something to draw on */}
      <Base.Indicator data-part="checkbox-indicator" aria-hidden="true">
        {indicator}
      </Base.Indicator>
      {children}
    </Base.Root>
  );
}

export type GroupProps = BaseGroup.Props;

/** Checkboxes with one value between them: the `value` of each one that is ticked. */
function Group(props: GroupProps): ReactElement {
  // an attribute of its own too: a Fieldset that renders this puts its data-part over ours
  return <BaseGroup data-checkbox-group="" data-part="checkbox-group" {...props} />;
}

export const Checkbox: {
  Root: typeof Root;
  Group: typeof Group;
} = { Root, Group };
