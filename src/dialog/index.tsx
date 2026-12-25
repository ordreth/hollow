"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Dialog as Base } from "@base-ui/react/dialog";
import type { ReactElement } from "react";
import * as parts from "../internal/dialog-parts";

// Focus, dismissal, scroll lock and ARIA come from Base UI. This file only names the parts and places the slots:
// no styles and nothing optional may be imported here.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="dialog-trigger" {...props} />;
}

export type ContentProps = parts.ContentProps;

function Content(props: ContentProps): ReactElement {
  return <parts.Content slug="dialog" {...props} />;
}

export type TitleProps = Base.Title.Props;

/** Names the dialog. Without one, give Content an aria-label. */
function Title(props: TitleProps): ReactElement {
  return <Base.Title data-part="dialog-title" {...props} />;
}

export type DescriptionProps = Base.Description.Props;

/** Read out after the name when the dialog opens. */
function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="dialog-description" {...props} />;
}

export type CloseProps = parts.CloseProps;

function Close(props: CloseProps): ReactElement {
  return <parts.Close slug="dialog" {...props} />;
}

export const Dialog: {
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
