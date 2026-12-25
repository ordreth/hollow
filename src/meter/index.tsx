"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Meter as Base } from "@base-ui/react/meter";
import type { ReactElement } from "react";

// Role, values and the text a screen reader says come from Base UI. This file only names the parts: no styles and
// nothing optional may be imported here.

export type RootProps = Base.Root.Props;

/** An amount within a range that is known, such as a disk or a battery. For a task, use Progress. */
function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="meter-root" {...props} />;
}

export type LabelProps = Base.Label.Props;

function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="meter-label" {...props} />;
}

export type ValueProps = Base.Value.Props;

function Value(props: ValueProps): ReactElement {
  return <Base.Value data-part="meter-value" {...props} />;
}

export type TrackProps = Base.Track.Props;

function Track(props: TrackProps): ReactElement {
  return <Base.Track data-part="meter-track" {...props} />;
}

export type IndicatorProps = Base.Indicator.Props;

function Indicator(props: IndicatorProps): ReactElement {
  return <Base.Indicator data-part="meter-indicator" {...props} />;
}

export const Meter: {
  Root: typeof Root;
  Label: typeof Label;
  Value: typeof Value;
  Track: typeof Track;
  Indicator: typeof Indicator;
} = { Root, Label, Value, Track, Indicator };
