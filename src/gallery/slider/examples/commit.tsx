import { useState } from "react";
import { Slider } from "../../../slider";

export default function Depth() {
  const [depth, setDepth] = useState(150);
  const [saved, setSaved] = useState(150);
  return (
    <div>
      {/* every move goes to value; letting go goes to onValueCommitted, the place to ask a server */}
      <Slider.Root
        value={depth}
        onValueChange={setDepth}
        onValueCommitted={setSaved}
        max={600}
        step={25}
        largeStep={100}
      >
        <Slider.Label>Depth in metres</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <p>Saved: {saved} m</p>
    </div>
  );
}
