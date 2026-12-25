"use client"; // a function is handed to Base.Input: a server component could not send it

import { OTPField as Base } from "@base-ui/react/otp-field";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactElement } from "react";

// The box of OTPField. Base UI gives its boxes `aria-invalid` for the `invalid` prop and a Form's errors only, not
// for a check that failed (`required`, `validate`): a screen reader would not be told. The state of a box knows.

type BoxProps = ComponentProps<"input"> & { render: Base.Input.Props["render"]; state: Base.Input.State };

function Box({ render, state, ref, ...props }: BoxProps): ReactElement {
  return useRender({
    defaultTagName: "input",
    // a render of the app's own is given what Base UI would give it
    render: typeof render === "function" ? (own) => render(own, state) : render,
    ref,
    // Base UI writes the attribute as undefined, and the app's own word wins
    props: { ...props, "aria-invalid": props["aria-invalid"] ?? (state.valid === false || undefined) },
  });
}

export function OTPInput({ render, ...props }: Base.Input.Props): ReactElement {
  return <Base.Input {...props} render={(own, state) => <Box {...own} render={render} state={state} />} />;
}
