"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Collapsible as Base } from "@base-ui/react/collapsible";
import type { ReactElement, ReactNode } from "react";

// Opening, the keyboard, ARIA and find-in-page come from Base UI. This file only names the parts and places the
// slot: no styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="collapsible-root" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** A sign after the words. Decorative. collapsible.css draws a chevron without one. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="collapsible-trigger" {...props}>
      {children}
      {/* there with or without a sign: a stylesheet has something to draw on */}
      <span data-part="collapsible-icon" aria-hidden="true">
        {icon}
      </span>
    </Base.Trigger>
  );
}

export type ContentProps = Base.Panel.Props;

/** What the trigger shows. The props are those of Base UI's `Collapsible.Panel`. */
function Content({ children, ...props }: ContentProps): ReactElement {
  return (
    <Base.Panel data-part="collapsible-panel" {...props}>
      {/* room around the content goes here: padding on the panel would keep its height from reaching zero */}
      <div data-part="collapsible-body">{children}</div>
    </Base.Panel>
  );
}

export const Collapsible: {
  Root: typeof Root;
  Trigger: typeof Trigger;
  Content: typeof Content;
} = { Root, Trigger, Content };
