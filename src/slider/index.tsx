"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Slider as Base } from "@base-ui/react/slider";
import type { ReactElement } from "react";

// Behaviour, keyboard, pointer and ARIA come from Base UI. This file only names the parts: no styles and nothing
// optional may be imported here.

export type RootProps<Value extends number | readonly number[] = number | readonly number[]> = Base.Root.Props<Value>;

/** One number gives one thumb; a list gives a range, with a thumb for each. */
function Root<Value extends number | readonly number[]>(props: RootProps<Value>): ReactElement {
  return <Base.Root data-part="slider-root" {...props} />;
}

export type LabelProps = Base.Label.Props;

function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="slider-label" {...props} />;
}

export type ValueProps = Base.Value.Props;

function Value(props: ValueProps): ReactElement {
  return <Base.Value data-part="slider-value" {...props} />;
}

export type ControlProps = Base.Control.Props;

/** Where a press or a drag counts. */
function Control(props: ControlProps): ReactElement {
  return <Base.Control data-part="slider-control" {...props} />;
}

export type TrackProps = Base.Track.Props;

function Track(props: TrackProps): ReactElement {
  return <Base.Track data-part="slider-track" {...props} />;
}

export type IndicatorProps = Base.Indicator.Props;

function Indicator(props: IndicatorProps): ReactElement {
  return <Base.Indicator data-part="slider-indicator" {...props} />;
}

export type ThumbProps = Base.Thumb.Props;

function Thumb(props: ThumbProps): ReactElement {
  return <Base.Thumb data-part="slider-thumb" {...props} />;
}

export const Slider: {
  Root: typeof Root;
  Label: typeof Label;
  Value: typeof Value;
  Control: typeof Control;
  Track: typeof Track;
  Indicator: typeof Indicator;
  Thumb: typeof Thumb;
} = { Root, Label, Value, Control, Track, Indicator, Thumb };
