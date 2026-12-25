"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Separator as Base } from "@base-ui/react/separator";
import type { ReactElement } from "react";

// The role and aria-orientation come from Base UI. This file only names the part: no styles and nothing optional may
// be imported here.

export type SeparatorProps = Base.Props;

export function Separator(props: SeparatorProps): ReactElement {
  return <Base data-part="separator-root" {...props} />;
}
