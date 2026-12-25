"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Calendar, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

// Opt-in layer for the `icon` slot of Trigger and the slots of the calendar. Needs the optional peer `lucide-react`.
// Any other element fits the same slots.

export { DownIcon, NextIcon, PreviousIcon } from "../calendar/icons";

export function CalendarIcon(props: LucideProps): ReactElement {
  return <Calendar aria-hidden="true" size="1em" {...props} />;
}
