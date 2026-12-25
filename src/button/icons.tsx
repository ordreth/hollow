"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `leading` and `icon` slots. Needs the optional peer `lucide-react`.
// Any other element fits the same slots; button.css turns whatever carries data-spin.
import { LoaderCircle, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

/** For work in progress. Decorative: the label says what is going on. */
export function SpinnerIcon(props: LucideProps): ReactElement {
  return <LoaderCircle aria-hidden="true" size="1em" data-spin="" {...props} />;
}
