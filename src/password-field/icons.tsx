"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `icon` and `revealedIcon` slots of Toggle. Needs the optional peer `lucide-react`. Any
// other element fits the same slots.
import { Eye, EyeOff, type LucideProps } from "lucide-react";
import type { ReactElement } from "react";

export function ShowIcon(props: LucideProps): ReactElement {
  return <Eye aria-hidden="true" size="1em" {...props} />;
}

export function HideIcon(props: LucideProps): ReactElement {
  return <EyeOff aria-hidden="true" size="1em" {...props} />;
}
