import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";
import type { ReactElement } from "react";

// The spring of every popup; each component re-exports it from its own `motion` layer.

function SpringPopup({
  open,
  instant,
  ...props
}: HTMLMotionProps<"div"> & { open: boolean; instant: boolean }): ReactElement {
  const reduced = useReducedMotion();
  const hidden = { opacity: 0, scale: reduced ? 1 : 0.95 };
  return (
    <motion.div
      {...props}
      // turns off the CSS transition of the surface, which would fight this one
      data-motion=""
      initial={hidden}
      // opacity has to move: it is how Base UI learns that the closing animation ended
      animate={open ? { opacity: 1, scale: 1 } : hidden}
      transition={reduced || instant ? { duration: 0 } : { type: "spring", duration: 0.25, bounce: 0.25 }}
    />
  );
}

// "delay" is a tooltip taking over from its neighbour: the two swap at once, as the stylesheet has it
export const springPopup = (props: object, state: { open: boolean }): ReactElement => (
  <SpringPopup
    {...(props as HTMLMotionProps<"div">)}
    open={state.open}
    instant={(state as { instant?: string }).instant === "delay"}
  />
);
