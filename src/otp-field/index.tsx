"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { OTPField as Base } from "@base-ui/react/otp-field";
import type { ReactElement } from "react";
import { OTPInput } from "../internal/otp-input";

// Typing, pasting, autofill, focus, keyboard, validation and submission come from Base UI. This file only names the
// parts: no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

/** A group of boxes holding one code. `length` is the number of boxes in it. */
function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="otp-field-root" {...props} />;
}

export type InputProps = Base.Input.Props;

/**
 * One box, one character. The first is named by the Field or the `<label>` and ignores `aria-label`; give each of
 * the others one, or they all take the same name.
 */
function Input(props: InputProps): ReactElement {
  return <OTPInput data-part="otp-field-input" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

/** Between two groups of boxes. It is no character of the code. */
function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-part="otp-field-separator" {...props} />;
}

export const OTPField: {
  Root: typeof Root;
  Input: typeof Input;
  Separator: typeof Separator;
} = { Root, Input, Separator };
