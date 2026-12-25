import { Slider } from "../../../slider";

const bands = [
  ["Bass", 70],
  ["Middle", 45],
  ["Treble", 60],
] as const;

export default function Equaliser() {
  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      {bands.map(([band, level]) => (
        <Slider.Root key={band} defaultValue={level} orientation="vertical">
          <Slider.Label>{band}</Slider.Label>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
          <Slider.Value />
        </Slider.Root>
      ))}
    </div>
  );
}
