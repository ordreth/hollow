"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Drawer as Base } from "@base-ui/react/drawer";
import type { ReactElement, ReactNode } from "react";

// Swipe, snap points, focus, dismissal, scroll lock and ARIA come from Base UI. This file only names the parts and
// places the slots: no styles and nothing optional may be imported here.

export type TriggerProps<Payload = unknown> = Base.Trigger.Props<Payload>;

function Trigger<Payload>(props: TriggerProps<Payload>): ReactElement {
  return <Base.Trigger data-part="drawer-trigger" {...props} />;
}

export type SwipeAreaProps = Base.SwipeArea.Props;

/** A strip of the screen that a swipe opens the drawer from. No keyboard reaches it: keep a Trigger too. */
function SwipeArea(props: SwipeAreaProps): ReactElement {
  return <Base.SwipeArea data-part="drawer-swipe-area" {...props} />;
}

export type ContentProps = Base.Popup.Props &
  Pick<Base.Portal.Props, "container" | "keepMounted"> & {
    /** Props of the layer behind the popup. `null` leaves it out, as for a drawer that is not modal. */
    backdrop?: Base.Backdrop.Props | null;
    /** Props of the box that holds the popup and listens for the swipe. */
    viewport?: Omit<Base.Viewport.Props, "children">;
  };

function Content({ container, keepMounted, backdrop, viewport, ...props }: ContentProps): ReactElement {
  return (
    <Base.Portal data-part="drawer-portal" container={container} keepMounted={keepMounted}>
      {backdrop !== null && <Base.Backdrop data-part="drawer-backdrop" {...backdrop} />}
      <Base.Viewport data-part="drawer-viewport" {...viewport}>
        <Base.Popup data-part="drawer-popup" {...props} />
      </Base.Viewport>
    </Base.Portal>
  );
}

export type BodyProps = Base.Content.Props;

/** The part that scrolls, between what stays put. A mouse selects its text instead of dragging the drawer. */
function Body(props: BodyProps): ReactElement {
  return <Base.Content data-part="drawer-body" {...props} />;
}

export type TitleProps = Base.Title.Props;

/** Names the drawer. Without one, give Content an aria-label. */
function Title(props: TitleProps): ReactElement {
  return <Base.Title data-part="drawer-title" {...props} />;
}

export type DescriptionProps = Base.Description.Props;

/** Read out after the name when the drawer opens. */
function Description(props: DescriptionProps): ReactElement {
  return <Base.Description data-part="drawer-description" {...props} />;
}

export type CloseProps = Base.Close.Props & {
  /** A sign for the button. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

function Close({ icon, children, ...props }: CloseProps): ReactElement {
  return (
    <Base.Close data-part="drawer-close" data-icon-only={icon && !children ? "" : undefined} {...props}>
      {children}
      {icon && (
        <span data-part="drawer-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Close>
  );
}

export type IndentProps = Base.Indent.Props;

/** The page, which steps back while a drawer of the same Provider is open. */
function Indent(props: IndentProps): ReactElement {
  return <Base.Indent data-part="drawer-indent" {...props} />;
}

export type IndentBackgroundProps = Base.IndentBackground.Props;

/** What shows around the Indent once it stepped back. */
function IndentBackground(props: IndentBackgroundProps): ReactElement {
  return <Base.IndentBackground data-part="drawer-indent-background" {...props} />;
}

export const Drawer: {
  Root: typeof Base.Root;
  Trigger: typeof Trigger;
  SwipeArea: typeof SwipeArea;
  Content: typeof Content;
  Body: typeof Body;
  Title: typeof Title;
  Description: typeof Description;
  Close: typeof Close;
  Provider: typeof Base.Provider;
  Indent: typeof Indent;
  IndentBackground: typeof IndentBackground;
  VirtualKeyboardProvider: typeof Base.VirtualKeyboardProvider;
  createHandle: typeof Base.createHandle;
} = {
  Root: Base.Root,
  Trigger,
  SwipeArea,
  Content,
  Body,
  Title,
  Description,
  Close,
  Provider: Base.Provider,
  Indent,
  IndentBackground,
  VirtualKeyboardProvider: Base.VirtualKeyboardProvider,
  createHandle: Base.createHandle,
};
