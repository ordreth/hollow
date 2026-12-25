"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Avatar as Base } from "@base-ui/react/avatar";
import type { ReactElement } from "react";

// Loading the picture and choosing between it and the fallback come from Base UI. This file only names the parts: no
// styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="avatar-root" {...props} />;
}

export type ImageProps = Base.Image.Props;

function Image(props: ImageProps): ReactElement {
  return <Base.Image data-part="avatar-image" {...props} />;
}

export type FallbackProps = Base.Fallback.Props;

function Fallback(props: FallbackProps): ReactElement {
  // ARIA allows no name on a bare span, so it would not be read: a named fallback stands for the picture
  const named = props["aria-label"] ?? props["aria-labelledby"];
  return <Base.Fallback data-part="avatar-fallback" role={named ? "img" : undefined} {...props} />;
}

export const Avatar: {
  Root: typeof Root;
  Image: typeof Image;
  Fallback: typeof Fallback;
} = { Root, Image, Fallback };
