import { useState } from "react";
import { Progress } from "../../progress";
import { Slider } from "../../slider";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one bar
const W = 264;
const HEIGHT = 58;
const TRACK = 34;

function Behaviour({ value }: { value: number }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="progressbar" aria-labelledby → Label</code>
      <code style={{ top: 22 }}>aria-valuenow="{value}" min="0" max="100"</code>
      <code style={{ top: TRACK + 6 }}>aria-valuetext="{value}%"</code>
      <code style={{ top: TRACK + 24 }}>no keys: it is read, not operated</code>
    </div>
  );
}

function Core({ value }: { value: number }) {
  return (
    <div className="bones">
      <span style={{ top: 0, height: 24, width: 130 }}>Label</span>
      <span style={{ top: 0, height: 24, width: 60, left: W - 60 }}>Value</span>
      <span style={{ top: TRACK, height: 24, width: W }}>Track</span>
      <span style={{ top: TRACK + 4, height: 16, width: `${value}%` }} />
    </div>
  );
}

function Surface({ value }: { value: number }) {
  return (
    <div data-part="progress-root" style={{ width: W, height: HEIGHT }}>
      <div data-part="progress-label">Specimen</div>
      <div data-part="progress-value">{value}%</div>
      <div data-part="progress-track" style={{ position: "absolute", top: TRACK + 8, left: 0, width: W }}>
        <div data-part="progress-indicator" style={{ height: "100%", width: `${value}%` }} />
      </div>
    </div>
  );
}

export function Anatomy() {
  // said once, here: the live bar and the planes show the same thing
  const [value, setValue] = useState(65);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "The role, the numbers and the words a screen reader says, from Base UI",
      hollow: true,
      node: <Behaviour value={value} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core value={value} /> },
    { name: "Surface", text: "progress.css over data attributes", node: <Surface value={value} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Progress.Root value={value}>
          <Progress.Label>Specimen</Progress.Label>
          <Progress.Value />
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
        <Slider.Root value={value} onValueChange={(next) => setValue(Number(next))}>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb aria-label="Specimen done" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <p>Move it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
