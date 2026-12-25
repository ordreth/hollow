"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Toggle as Base } from "@base-ui/react/toggle";
import type { ReactElement } from "react";

// Pressing, the keyboard and aria-pressed come from Base UI. This file only names the part: no styles and nothing
// optional may be imported here.

export type ToggleProps<Value extends string = string> = Base.Props<Value>;

export function Toggle<Value extends string>(props: ToggleProps<Value>): ReactElement {
  // the surface hangs on data-toggle: a trigger that renders this puts its own data-part over ours
  return <Base<Value> data-toggle="" data-part="toggle-root" {...props} />;
}
