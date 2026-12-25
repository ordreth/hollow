"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `leading` and `icon` slots. Needs the optional peer `lucide-react`. Any other element fits the
// same slots. The stylesheet mirrors what is in them under dir="rtl".

import { ChevronLeft, ChevronRight, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

export function PreviousIcon(props: LucideProps): ReactElement {
  return <ChevronLeft aria-hidden="true" size="1em" {...props} />;
}

export function NextIcon(props: LucideProps): ReactElement {
  return <ChevronRight aria-hidden="true" size="1em" {...props} />;
}
