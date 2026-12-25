import { useState } from "react";
import { Button } from "../../../button";

export default function States() {
  const [presses, setPresses] = useState(0);
  return (
    <>
      <Button disabled>Unavailable</Button>

      {/* still reached by the keyboard, so that the reason can be read */}
      <Button disabled focusableWhenDisabled aria-describedby="button-why">
        Export report
      </Button>
      <span id="button-why">Pick a date range first.</span>

      {/* another element that acts as a button has to be told it is not one */}
      <Button render={<span />} nativeButton={false} onClick={() => setPresses(presses + 1)}>
        A span, pressed {presses}×
      </Button>

      {/* a link stays a link: it only borrows the look */}
      <a href="#/button" data-button="">
        A link, not a button
      </a>
    </>
  );
}
