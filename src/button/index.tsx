"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Button as Base } from "@base-ui/react/button";
import { Children, type ReactElement, type ReactNode } from "react";

// The keyboard and the disabled states come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here.

export type ButtonProps = Base.Props & {
  /** A sign before the label. Decorative. */
  leading?: ReactNode;
  /** A sign after the label. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

const sign = (part: string, node: ReactNode) =>
  node && (
    <span data-part={part} aria-hidden="true">
      {node}
    </span>
  );

export function Button({ leading, icon, children, ...props }: ButtonProps): ReactElement {
  // a trigger that renders this may hand it a list with nothing in it, so `!children` would not do
  const iconOnly = Boolean(leading || icon) && Children.toArray(children).every((child) => child === "");
  return (
    // the surface hangs on data-button: a trigger that renders this puts its own data-part over ours
    <Base
      data-button=""
      data-part="button-root"
      {...props}
      // after the props, and only when true: Dialog.Close hands over an undefined one of its own
      {...(iconOnly ? { "data-icon-only": "" } : {})}
    >
      {sign("button-leading", leading)}
      {children}
      {sign("button-icon", icon)}
    </Base>
  );
}
