"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Check, ChevronDown, ChevronsUpDown, type LucideProps, X } from "lucide-react";
import type { ReactElement } from "react";

// The icons more than one component offers; each re-exports them from its own `icons` layer.

export function ChevronIcon(props: LucideProps): ReactElement {
  return <ChevronsUpDown aria-hidden="true" size="1em" {...props} />;
}

export function CheckIcon(props: LucideProps): ReactElement {
  return <Check aria-hidden="true" size="1em" {...props} />;
}

export function CloseIcon(props: LucideProps): ReactElement {
  return <X aria-hidden="true" size="1em" {...props} />;
}

/** For what opens below its trigger; a stylesheet turns it round while it is open. */
export function DownIcon(props: LucideProps): ReactElement {
  return <ChevronDown aria-hidden="true" size="1em" {...props} />;
}
