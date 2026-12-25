"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Field as Base } from "@base-ui/react/field";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { Form as BaseForm } from "@base-ui/react/form";
import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps, ReactElement } from "react";

// Labels, descriptions, validation and submission come from Base UI. This file only names the parts:
// no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="field-root" {...props} />;
}

export type LabelProps = Base.Label.Props;

function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="field-label" {...props} />;
}

export type InputProps = BaseInput.Props;

function Input(props: InputProps): ReactElement {
  return <BaseInput data-part="field-input" {...props} />;
}

export type TextareaProps = Omit<ComponentProps<"textarea">, "className" | "style" | "defaultValue"> &
  Pick<Base.Control.Props, "className" | "style" | "render" | "defaultValue" | "onValueChange">;

function Textarea({ render = <textarea />, ...props }: TextareaProps): ReactElement {
  // Base UI types its control as an <input>; what it renders here is a textarea, which takes these
  return <Base.Control data-part="field-textarea" render={render} {...(props as Base.Control.Props)} />;
}

export type DescriptionProps = Base.Description.Props;

function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="field-description" {...props} />;
}

export type ErrorProps = Base.Error.Props;

// not `Error`, which would hide the global one
function ErrorMessage(props: ErrorProps): ReactElement {
  return <Base.Error data-part="field-error" {...props} />;
}

export type ItemProps = Base.Item.Props;

/** One choice of a group, with a label and a description of its own. */
function Item(props: ItemProps): ReactElement {
  return <Base.Item data-part="field-item" {...props} />;
}

export type ValidityProps = Base.Validity.Props;

export const Field: {
  Root: typeof Root;
  Label: typeof Label;
  Input: typeof Input;
  Textarea: typeof Textarea;
  Description: typeof Description;
  Error: typeof ErrorMessage;
  Item: typeof Item;
  Validity: typeof Base.Validity;
} = { Root, Label, Input, Textarea, Description, Error: ErrorMessage, Item, Validity: Base.Validity };

export type FieldsetRootProps = BaseFieldset.Root.Props;

function FieldsetRoot(props: FieldsetRootProps): ReactElement {
  return <BaseFieldset.Root data-part="fieldset-root" {...props} />;
}

export type FieldsetLegendProps = BaseFieldset.Legend.Props;

function FieldsetLegend(props: FieldsetLegendProps): ReactElement {
  return <BaseFieldset.Legend data-part="fieldset-legend" {...props} />;
}

export const Fieldset: {
  Root: typeof FieldsetRoot;
  Legend: typeof FieldsetLegend;
} = { Root: FieldsetRoot, Legend: FieldsetLegend };

export type FormProps<Values extends Record<string, unknown> = Record<string, unknown>> = BaseForm.Props<Values>;

export function Form<Values extends Record<string, unknown> = Record<string, unknown>>(
  props: FormProps<Values>,
): ReactElement {
  return <BaseForm data-part="form-root" {...props} />;
}
