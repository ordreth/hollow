"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Switch as Base } from "@base-ui/react/switch";
import type { ReactElement } from "react";

// Turning on and off, the keyboard, validation and submission come from Base UI. This file only names the parts:
// no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  // the surface hangs on data-switch: a trigger that renders this puts its own data-part over ours
  return <Base.Root data-switch="" data-part="switch-root" {...props} />;
}

export type ThumbProps = Base.Thumb.Props;

/** The knob that moves. What is put inside it is a sign, and decorative: the state is said by the switch. */
function Thumb(props: ThumbProps): ReactElement {
  return <Base.Thumb data-part="switch-thumb" aria-hidden="true" {...props} />;
}

export const Switch: {
  Root: typeof Root;
  Thumb: typeof Thumb;
} = { Root, Thumb };
