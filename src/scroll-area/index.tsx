"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { ScrollArea as Base } from "@base-ui/react/scroll-area";
import type { ReactElement } from "react";

// Scrolling is the browser's own. The sizes of the thumbs, dragging them and what overflows come from Base UI. This
// file only names the parts: no styles and nothing optional may be imported here.
//
// Base UI adds a <style> element that hides the native scrollbars. A strict Content Security Policy refuses it
// unless its CSPProvider gives a nonce, or turns the element off with disableStyleElements; the surface hides them
// in both cases.

export type RootProps = Base.Root.Props;

/**
 * Holds the viewport and the scrollbars. Give it a height (or a max-height), or nothing overflows; without the
 * stylesheet the viewport needs `height: 100%` too.
 */
function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="scroll-area-root" {...props} />;
}

export type ViewportProps = Base.Viewport.Props;

/**
 * What scrolls. It takes the focus only while something overflows; name it, with `role="region"` and an aria-label,
 * so that whoever lands there hears what it is.
 */
function Viewport(props: ViewportProps): ReactElement {
  return <Base.Viewport data-part="scroll-area-viewport" {...props} />;
}

export type ContentProps = Base.Content.Props;

/** Around what scrolls, so that a change of its size is noticed. */
function Content(props: ContentProps): ReactElement {
  return <Base.Content data-part="scroll-area-content" {...props} />;
}

export type ScrollbarProps = Base.Scrollbar.Props;

/** Hidden from screen readers. It is there only while its direction overflows, unless `keepMounted`. */
function Scrollbar(props: ScrollbarProps): ReactElement {
  return <Base.Scrollbar data-part="scroll-area-scrollbar" {...props} />;
}

export type ThumbProps = Base.Thumb.Props;

function Thumb(props: ThumbProps): ReactElement {
  return <Base.Thumb data-part="scroll-area-thumb" {...props} />;
}

export type CornerProps = Base.Corner.Props;

/** Where a vertical and a horizontal scrollbar meet. */
function Corner(props: CornerProps): ReactElement {
  return <Base.Corner data-part="scroll-area-corner" {...props} />;
}

export const ScrollArea: {
  Root: typeof Root;
  Viewport: typeof Viewport;
  Content: typeof Content;
  Scrollbar: typeof Scrollbar;
  Thumb: typeof Thumb;
  Corner: typeof Corner;
} = { Root, Viewport, Content, Scrollbar, Thumb, Corner };
