"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { PasswordFieldPreview as Base } from "@base-ui/react/password-field";
import type { ReactElement, ReactNode } from "react";

// Showing and hiding, hiding again on submit, autocomplete and the Field's state come from Base UI, where the
// engine is still a preview. This file only names the parts and places the slots: no styles and nothing optional
// may be imported here.

export type RootProps = Base.Root.Props;

/** Holds whether the password shows. Renders no element of its own. */
function Root(props: RootProps): ReactElement {
  return <Base.Root {...props} />;
}

export type GroupProps = Base.Group.Props;

/** The box around the input and its toggle. */
function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="password-field-group" {...props} />;
}

export type InputProps = Base.Input.Props;

/** `autoComplete` is "current-password" unless said: give "new-password" where one is being chosen. */
function Input(props: InputProps): ReactElement {
  return <Base.Input data-part="password-field-input" {...props} />;
}

const sign = (match: "on" | "off", icon: ReactNode) =>
  icon && (
    <Base.ToggleIndicator data-part="password-field-indicator" match={match}>
      {icon}
    </Base.ToggleIndicator>
  );

export type ToggleProps = Base.Toggle.Props & {
  /** What the button shows while the password is hidden. Decorative. */
  icon?: ReactNode;
  /** What it shows while the password can be read. Decorative. */
  revealedIcon?: ReactNode;
};

/**
 * Takes an `aria-label`, which stays the same: the pressed state says whether the password shows.
 * password-field.css draws an eye where there is nothing.
 */
function Toggle({ icon, revealedIcon, children, ...props }: ToggleProps): ReactElement {
  return (
    <Base.Toggle data-part="password-field-toggle" {...props}>
      {sign("off", icon)}
      {sign("on", revealedIcon)}
      {children}
    </Base.Toggle>
  );
}

export const PasswordField: {
  Root: typeof Root;
  Group: typeof Group;
  Input: typeof Input;
  Toggle: typeof Toggle;
} = { Root, Group, Input, Toggle };
