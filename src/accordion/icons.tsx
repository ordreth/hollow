"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

// Opt-in layer for the `icon` slot. Needs the optional peer `lucide-react`.
// Any other element fits the same slot.
export { DownIcon as ChevronIcon } from "../internal/icons";
