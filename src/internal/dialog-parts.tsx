"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Dialog as Base } from "@base-ui/react/dialog";
import type { ReactElement, ReactNode } from "react";

// The parts of Dialog and AlertDialog that hold more than a name. Base UI's alert dialog is made of the parts of its
// dialog, so only `data-part` differs: `slug` is the component's.

export type ContentProps = Base.Popup.Props &
  Pick<Base.Portal.Props, "container" | "keepMounted"> & {
    /** Props of the layer behind the popup. `null` leaves it out, as for a dialog that is not modal. */
    backdrop?: Base.Backdrop.Props | null;
    /** Props of the box that holds the popup, and scrolls when the popup does not fit. */
    viewport?: Omit<Base.Viewport.Props, "children">;
  };

export function Content({
  slug,
  container,
  keepMounted,
  backdrop,
  viewport,
  ...props
}: ContentProps & { slug: string }): ReactElement {
  return (
    <Base.Portal data-part={`${slug}-portal`} container={container} keepMounted={keepMounted}>
      {backdrop !== null && <Base.Backdrop data-part={`${slug}-backdrop`} {...backdrop} />}
      <Base.Viewport data-part={`${slug}-viewport`} {...viewport}>
        <Base.Popup data-part={`${slug}-popup`} {...props} />
      </Base.Viewport>
    </Base.Portal>
  );
}

export type CloseProps = Base.Close.Props & {
  /** A sign for the button. Decorative: a button with nothing else takes an aria-label. */
  icon?: ReactNode;
};

export function Close({ slug, icon, children, ...props }: CloseProps & { slug: string }): ReactElement {
  return (
    <Base.Close data-part={`${slug}-close`} data-icon-only={icon && !children ? "" : undefined} {...props}>
      {children}
      {icon && (
        <span data-part={`${slug}-icon`} aria-hidden="true">
          {icon}
        </span>
      )}
    </Base.Close>
  );
}
