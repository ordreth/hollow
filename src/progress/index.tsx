"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Progress as Base } from "@base-ui/react/progress";
import type { ReactElement } from "react";

// Role, values and the text a screen reader says come from Base UI. This file only names the parts: no styles and
// nothing optional may be imported here.

export type RootProps = Base.Root.Props;

/** How far a task has got. A `value` of null says that it is not known. */
function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="progress-root" {...props} />;
}

export type LabelProps = Base.Label.Props;

function Label(props: LabelProps): ReactElement {
  return <Base.Label data-part="progress-label" {...props} />;
}

export type ValueProps = Base.Value.Props;

function Value(props: ValueProps): ReactElement {
  return <Base.Value data-part="progress-value" {...props} />;
}

export type TrackProps = Base.Track.Props;

function Track(props: TrackProps): ReactElement {
  return <Base.Track data-part="progress-track" {...props} />;
}

export type IndicatorProps = Base.Indicator.Props;

function Indicator(props: IndicatorProps): ReactElement {
  return <Base.Indicator data-part="progress-indicator" {...props} />;
}

export const Progress: {
  Root: typeof Root;
  Label: typeof Label;
  Value: typeof Value;
  Track: typeof Track;
  Indicator: typeof Indicator;
} = { Root, Label, Value, Track, Indicator };
