"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Tabs as Base } from "@base-ui/react/tabs";
import type { ReactElement } from "react";

// The choice, the arrows, ARIA and where the active tab is come from Base UI. This file only names the parts: no
// styles and nothing optional may be imported here.

export type RootProps = Base.Root.Props;

function Root(props: RootProps): ReactElement {
  return <Base.Root data-part="tabs-root" {...props} />;
}

export type ListProps = Base.List.Props;

function List(props: ListProps): ReactElement {
  return <Base.List data-part="tabs-list" {...props} />;
}

export type TabProps = Base.Tab.Props;

function Tab(props: TabProps): ReactElement {
  // the surface hangs on data-tabs-tab: a Tooltip.Trigger that renders this puts its own data-part over ours
  return <Base.Tab data-tabs-tab="" data-part="tabs-tab" {...props} />;
}

export type IndicatorProps = Base.Indicator.Props;

/**
 * Lies on the active tab; it goes inside the List. On a server it is hidden until the app is hydrated:
 * `renderBeforeHydration` adds an inline script for that gap, which a strict policy only runs with the nonce of
 * Base UI's CSPProvider.
 */
function Indicator(props: IndicatorProps): ReactElement {
  return <Base.Indicator data-part="tabs-indicator" {...props} />;
}

export type PanelProps = Base.Panel.Props;

function Panel(props: PanelProps): ReactElement {
  return <Base.Panel data-part="tabs-panel" {...props} />;
}

export const Tabs: {
  Root: typeof Root;
  List: typeof List;
  Tab: typeof Tab;
  Indicator: typeof Indicator;
  Panel: typeof Panel;
} = { Root, List, Tab, Indicator, Panel };
