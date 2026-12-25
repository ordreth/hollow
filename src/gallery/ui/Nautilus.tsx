import { useState } from "react";
import still from "../../../brand/nautilus.svg?url";
import growing from "../../../brand/nautilus-grow.svg?url";
import { reducedMotion } from "../router";

// The mark, growing its chambers; a press grows it again. It is an image that animates itself.
export function Nautilus() {
  const [times, setTimes] = useState(0);
  if (reducedMotion()) return <img className="nautilus" src={still} alt="" width="168" height="168" />;
  return (
    <button type="button" className="nautilus" aria-label="Grow the nautilus again" onClick={() => setTimes(times + 1)}>
      {/* a new address, or the browser keeps the one that has already grown */}
      <img key={times} src={times ? `${growing}?${times}` : growing} alt="" width="168" height="168" />
    </button>
  );
}
