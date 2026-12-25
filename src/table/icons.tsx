"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `indicator` slot. Needs the optional peer `lucide-react`.

import { ArrowUp, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

/** For a sort button: table.css turns it round when descending, and fades it while unsorted. */
export function SortIcon(props: LucideProps): ReactElement {
  return <ArrowUp aria-hidden="true" size="1em" {...props} />;
}
