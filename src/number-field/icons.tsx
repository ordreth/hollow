"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `icon` slot of Decrement, Increment and ScrubAreaCursor. Needs the optional peer
// `lucide-react`. Any other element fits the same slot.
import { type LucideProps, Minus, MoveHorizontal, Plus } from "lucide-react";
import type { ReactElement } from "react";

export function MinusIcon(props: LucideProps): ReactElement {
  return <Minus aria-hidden="true" size="1em" {...props} />;
}

export function PlusIcon(props: LucideProps): ReactElement {
  return <Plus aria-hidden="true" size="1em" {...props} />;
}

export function ScrubIcon(props: LucideProps): ReactElement {
  return <MoveHorizontal aria-hidden="true" size="1em" {...props} />;
}
