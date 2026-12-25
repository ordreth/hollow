import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { springPopup } from "./motion";

// what the spring is told to do, which a finished animation would not say
const transition = vi.hoisted(() => vi.fn());
vi.mock("motion/react", () => ({
  useReducedMotion: () => false,
  motion: {
    div: (props: { transition: unknown }) => {
      transition(props.transition);
      return <div />;
    },
  },
}));

afterEach(cleanup);

test("a tooltip next to an open one swaps at once, and the others spring", () => {
  render(springPopup({}, { open: true }));
  expect(transition).toHaveBeenLastCalledWith(expect.objectContaining({ type: "spring" }));
  // the one that opens and the one that closes are both marked
  for (const open of [true, false]) {
    render(springPopup({}, { open, instant: "delay" } as { open: boolean }));
    expect(transition).toHaveBeenLastCalledWith({ duration: 0 });
  }
});
