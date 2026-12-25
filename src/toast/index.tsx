"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Toast as Base } from "@base-ui/react/toast";
import type { ReactElement, ReactNode } from "react";

// Timers, stacking, swiping, F6, Escape, announcements and ARIA come from Base UI. This file only names the parts
// and places the slots: no styles and nothing optional may be imported here.

export type ProviderProps = Base.Provider.Props;

/** One toast as the manager holds it, to hand to Root. */
export type ToastObject = Base.Root.ToastObject;

export type ViewportProps = Base.Viewport.Props & Pick<Base.Portal.Props, "container">;

/** The portal and the live region in one. It stays in the page while empty, so that what arrives is announced. */
function Viewport({ container, ...props }: ViewportProps): ReactElement {
  return (
    <Base.Portal data-part="toast-portal" container={container}>
      <Base.Viewport data-part="toast-viewport" {...props} />
    </Base.Portal>
  );
}

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="toast-root" {...props} />;
}

export type ContentProps = Base.Content.Props;

/** What is in the toast. In a stack it says which ones are behind, and tells Root its height. */
function Content(props: ContentProps): ReactElement {
  return <Base.Content data-part="toast-content" {...props} />;
}

export type TitleProps = Base.Title.Props;

/** Shows the toast's title, and names it. */
function Title(props: TitleProps): ReactElement {
  return <Base.Title data-part="toast-title" {...props} />;
}

export type DescriptionProps = Base.Description.Props;

function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="toast-description" {...props} />;
}

export type ActionProps = Base.Action.Props;

/** The button of the toast's actionProps; nothing without them or children. It does not close the toast. */
function Action(props: ActionProps): ReactElement {
  return <Base.Action data-part="toast-action" {...props} />;
}

export type CloseProps = Base.Close.Props & {
  /** A sign for the button. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

function Close({ icon, children, ...props }: CloseProps): ReactElement {
  return (
    <Base.Close data-part="toast-close" data-icon-only={icon && !children ? "" : undefined} {...props}>
      {children}
      {icon && (
        <span data-part="toast-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Close>
  );
}

export const Toast: {
  Provider: typeof Base.Provider;
  Viewport: typeof Viewport;
  Root: typeof Root;
  Content: typeof Content;
  Title: typeof Title;
  Description: typeof Description;
  Action: typeof Action;
  Close: typeof Close;
  useToastManager: typeof Base.useToastManager;
  createToastManager: typeof Base.createToastManager;
} = {
  Provider: Base.Provider,
  Viewport,
  Root,
  Content,
  Title,
  Description,
  Action,
  Close,
  useToastManager: Base.useToastManager,
  createToastManager: Base.createToastManager,
};
