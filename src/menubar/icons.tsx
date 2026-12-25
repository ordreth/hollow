"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { ChevronRight, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

// Opt-in layer for the `leading`, `indicator` and `icon` slots. Needs the optional peer `lucide-react`.
// Any other element fits the same slots.
export { CheckIcon } from "../internal/icons";

/** For a SubmenuTrigger; the stylesheet turns it round in right-to-left text. */
export function SubmenuIcon(props: LucideProps): ReactElement {
  return <ChevronRight aria-hidden="true" size="1em" {...props} />;
}
