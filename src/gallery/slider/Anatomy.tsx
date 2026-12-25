import { useState } from "react";
import { Slider } from "../../slider";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one slider
const W = 264;
const HEIGHT = 74;
const CONTROL = 34;

function Behaviour({ value }: { value: number }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>role="group" aria-labelledby → Label</code>
      <code style={{ top: 22 }}>input type="range", named by the Label</code>
      <code style={{ top: CONTROL + 6 }}>aria-valuenow="{value}" min="0" max="100"</code>
      <code style={{ top: CONTROL + 24 }}>keys, press, drag, touch</code>
    </div>
  );
}

function Core({ value }: { value: number }) {
  return (
    <div className="bones">
      <span style={{ top: 0, height: 24, width: 130 }}>Label</span>
      <span style={{ top: 0, height: 24, width: 60, left: W - 60 }}>Value</span>
      <span style={{ top: CONTROL, height: 40, width: W }}>Control, Track</span>
      <span style={{ top: CONTROL + 10, height: 20, width: 20, left: `${value}%`, translate: "-50%" }} />
    </div>
  );
}

function Surface({ value }: { value: number }) {
  return (
    <div data-part="slider-root" style={{ width: W, position: "relative", height: HEIGHT }}>
      <div data-part="slider-label">Specimen</div>
      <div data-part="slider-value">{value}</div>
      <div data-part="slider-control" style={{ position: "absolute", top: CONTROL, left: 0, width: W, height: 40 }}>
        <div data-part="slider-track" style={{ position: "relative" }}>
          <div data-part="slider-indicator" style={{ height: "100%", width: `${value}%` }} />
          <div
            data-part="slider-thumb"
            style={{ position: "absolute", top: "50%", left: `${value}%`, translate: "-50% -50%" }}
          />
        </div>
      </div>
    </div>
  );
}

export function Anatomy() {
  // said once, here: the live slider and the planes show the same thing
  const [value, setValue] = useState(65);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "The range input, the keys, the pointer and the form, from Base UI",
      hollow: true,
      node: <Behaviour value={value} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core value={value} /> },
    { name: "Surface", text: "slider.css over data attributes", node: <Surface value={value} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Slider.Root value={value} onValueChange={setValue}>
          <Slider.Label>Specimen level</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <p>Move it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
