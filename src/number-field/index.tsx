"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { NumberField as Base } from "@base-ui/react/number-field";
import type { ReactElement, ReactNode } from "react";

// Typing, stepping, formatting, scrubbing, validation and submission come from Base UI. This file only names the
// parts and places the slot: no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="number-field-root" {...props} />;
}

export type GroupProps = Base.Group.Props;

/** The box around the input and its buttons. */
function Group(props: GroupProps): ReactElement {
  return <Base.Group data-part="number-field-group" {...props} />;
}

export type InputProps = Base.Input.Props;

function Input(props: InputProps): ReactElement {
  return <Base.Input data-part="number-field-input" {...props} />;
}

const sign = (icon: ReactNode) =>
  icon && (
    <span data-part="number-field-icon" aria-hidden="true">
      {icon}
    </span>
  );

export type DecrementProps = Base.Decrement.Props & {
  /** The sign of the button. Decorative. number-field.css draws a minus where there is nothing. */
  icon?: ReactNode;
};

/** Named "Decrease" unless given an `aria-label`. */
function Decrement({ icon, children, ...props }: DecrementProps): ReactElement {
  return (
    <Base.Decrement data-part="number-field-decrement" {...props}>
      {sign(icon)}
      {children}
    </Base.Decrement>
  );
}

export type IncrementProps = Base.Increment.Props & {
  /** The sign of the button. Decorative. number-field.css draws a plus where there is nothing. */
  icon?: ReactNode;
};

/** Named "Increase" unless given an `aria-label`. */
function Increment({ icon, children, ...props }: IncrementProps): ReactElement {
  return (
    <Base.Increment data-part="number-field-increment" {...props}>
      {sign(icon)}
      {children}
    </Base.Increment>
  );
}

export type ScrubAreaProps = Base.ScrubArea.Props;

/** Dragged along to change the number; put the label in it. */
function ScrubArea(props: ScrubAreaProps): ReactElement {
  // Base UI does not say which way it goes, and the surface draws a different pointer for each
  return (
    <Base.ScrubArea data-part="number-field-scrub-area" data-direction={props.direction ?? "horizontal"} {...props} />
  );
}

export type ScrubAreaCursorProps = Base.ScrubAreaCursor.Props & {
  /** The sign that stands for the pointer while it is locked. Decorative. */
  icon?: ReactNode;
};

/** There only while a mouse or pen scrubs, and not in Safari. */
function ScrubAreaCursor({ icon, children, ...props }: ScrubAreaCursorProps): ReactElement {
  return (
    <Base.ScrubAreaCursor data-part="number-field-scrub-area-cursor" {...props}>
      {sign(icon)}
      {children}
    </Base.ScrubAreaCursor>
  );
}

export const NumberField: {
  Root: typeof Root;
  Group: typeof Group;
  Input: typeof Input;
  Decrement: typeof Decrement;
  Increment: typeof Increment;
  ScrubArea: typeof ScrubArea;
  ScrubAreaCursor: typeof ScrubAreaCursor;
} = { Root, Group, Input, Decrement, Increment, ScrubArea, ScrubAreaCursor };
