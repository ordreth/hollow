// Opt-in layer: <NavigationMenu.Popup render={springPopup}>. Needs the optional peer `motion`.

import type { ReactElement } from "react";
import { springPopup as spring } from "../internal/spring-popup";

// The spring draws a <div> where Base UI has a <nav>: the role keeps the landmark.
export const springPopup = (props: object, state: { open: boolean }): ReactElement =>
  spring({ role: "navigation", ...props }, state);
