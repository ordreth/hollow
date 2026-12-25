import { Slider } from "../../../slider";

const euros = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } as const;

export default function Price() {
  return (
    // the thumbs keep at least two steps between them, and push each other along
    <Slider.Root defaultValue={[120, 380]} max={500} step={10} minStepsBetweenValues={2} format={euros} locale="en-IE">
      <Slider.Label>Price</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          {/* the label names the group; each thumb needs a name of its own, and its place for the server */}
          <Slider.Thumb index={0} aria-label="Lowest price" />
          <Slider.Thumb index={1} aria-label="Highest price" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
