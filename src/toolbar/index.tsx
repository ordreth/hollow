"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Toolbar as Base } from "@base-ui/react/toolbar";
import type { ReactElement } from "react";

// The one Tab stop, the arrows and ARIA come from Base UI. This file only names the parts: no styles and nothing
// optional may be imported here. Each part has a data attribute besides `data-part`, for the surface: a trigger that
// renders one of these puts its own data-part over ours.

export type RootProps = Base.Root.Props;

/** Takes an `aria-label`. */
function Root(props: RootProps): ReactElement {
  return <Base.Root data-toolbar="" data-part="toolbar-root" {...props} />;
}

export type GroupProps = Base.Group.Props;

function Group(props: GroupProps): ReactElement {
  return <Base.Group data-toolbar-group="" data-part="toolbar-group" {...props} />;
}

export type ButtonProps = Base.Button.Props;

/** `render` makes it another control of ours or a trigger. Disabled, it can still be arrowed to. */
function Button(props: ButtonProps): ReactElement {
  return <Base.Button data-toolbar-button="" data-part="toolbar-button" {...props} />;
}

export type LinkProps = Base.Link.Props;

function Link(props: LinkProps): ReactElement {
  return <Base.Link data-toolbar-link="" data-part="toolbar-link" {...props} />;
}

export type InputProps = Base.Input.Props;

/** A text field. The left and right arrows move to the next control only from either end of its text. */
function Input(props: InputProps): ReactElement {
  return <Base.Input data-toolbar-input="" data-part="toolbar-input" {...props} />;
}

export type SeparatorProps = Base.Separator.Props;

/** A line across the toolbar, between two groups. */
function Separator(props: SeparatorProps): ReactElement {
  return <Base.Separator data-toolbar-separator="" data-part="toolbar-separator" {...props} />;
}

export const Toolbar: {
  Root: typeof Root;
  Group: typeof Group;
  Button: typeof Button;
  Link: typeof Link;
  Input: typeof Input;
  Separator: typeof Separator;
} = { Root, Group, Button, Link, Input, Separator };
