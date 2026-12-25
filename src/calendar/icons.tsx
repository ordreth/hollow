"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `previousIcon`, `nextIcon` and `dropdownIcon` slots. Needs the optional peer `lucide-react`.
// Any other element fits the same slots. The stylesheet mirrors the first two right to left.
export { DownIcon } from "../internal/icons";
export { NextIcon, PreviousIcon } from "../pagination/icons";
