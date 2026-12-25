"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Accordion as Base } from "@base-ui/react/accordion";
import type { ReactElement, ReactNode } from "react";

// Opening, one at a time or many, the keyboard, ARIA and find-in-page come from Base UI. This file only names the
// parts and places the slot: no styles and nothing optional may be imported here.

export type RootProps<Value = unknown> = Base.Root.Props<Value>;

function Root<Value>(props: RootProps<Value>): ReactElement {
  return <Base.Root<Value> data-part="accordion-root" {...props} />;
}

export type ItemProps = Base.Item.Props;

function Item(props: ItemProps): ReactElement {
  return <Base.Item data-part="accordion-item" {...props} />;
}

export type HeaderProps = Base.Header.Props;

/** The heading around a trigger: an h3, or with `render` the level the page calls for. */
function Header(props: HeaderProps): ReactElement {
  return <Base.Header data-part="accordion-header" {...props} />;
}

export type TriggerProps = Base.Trigger.Props & {
  /** A sign after the words. Decorative. accordion.css draws a chevron without one. */
  icon?: ReactNode;
};

function Trigger({ icon, children, ...props }: TriggerProps): ReactElement {
  return (
    <Base.Trigger data-part="accordion-trigger" {...props}>
      {children}
      {/* there with or without a sign: a stylesheet has something to draw on */}
      <span data-part="accordion-icon" aria-hidden="true">
        {icon}
      </span>
    </Base.Trigger>
  );
}

export type ContentProps = Base.Panel.Props;

/** What a trigger shows. The props are those of Base UI's `Accordion.Panel`. */
function Content({ children, ...props }: ContentProps): ReactElement {
  return (
    <Base.Panel data-part="accordion-panel" {...props}>
      {/* room around the content goes here: padding on the panel would keep its height from reaching zero */}
      <div data-part="accordion-body">{children}</div>
    </Base.Panel>
  );
}

export const Accordion: {
  Root: typeof Root;
  Item: typeof Item;
  Header: typeof Header;
  Trigger: typeof Trigger;
  Content: typeof Content;
} = { Root, Item, Header, Trigger, Content };
