"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { AlertDialog as Base } from "@base-ui/react/alert-dialog";
import type { ReactElement } from "react";
import * as parts from "../internal/dialog-parts";

// Base UI makes it modal, gives it the alertdialog role, and ignores a press beside it. Focus, Escape and the scroll
// lock are its too. This file only names the parts and places the slots: no styles and nothing optional here.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="alert-dialog-trigger" {...props} />;
}

export type ContentProps = parts.ContentProps;

function Content(props: ContentProps): ReactElement {
  return <parts.Content slug="alert-dialog" {...props} />;
}

export type TitleProps = Base.Title.Props;

/** Names the dialog: the question. Without one, give Content an aria-label. */
function Title(props: TitleProps): ReactElement {
  return <Base.Title data-part="alert-dialog-title" {...props} />;
}

export type DescriptionProps = Base.Description.Props;

/** Read out after the name when the dialog opens: what happens on a yes. */
function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="alert-dialog-description" {...props} />;
}

export type CloseProps = parts.CloseProps;

/** Every answer is one. The first in the popup gets the focus, so put the harmless one first. */
function Close(props: CloseProps): ReactElement {
  return <parts.Close slug="alert-dialog" {...props} />;
}

export const AlertDialog: {
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
  Title: typeof Title;
  Description: typeof Description;
  Close: typeof Close;
  createHandle: typeof Base.createHandle;
} = {
  Root: Base.Root,
  Trigger,
  Content,
  Title,
  Description,
  Close,
  createHandle: Base.createHandle,
};
