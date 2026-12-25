import { Meter } from "../../../meter";

const width = { width: "14rem" };

export default function Units() {
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <Meter.Root style={width} value={48} max={64} format={{ style: "unit", unit: "gigabyte" }} locale="en-US">
        <Meter.Label>Memory in use</Meter.Label>
        <Meter.Value />
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
      {/* a range may start below nothing */}
      <Meter.Root style={width} value={8} min={-10} max={30} format={{ style: "unit", unit: "celsius" }} locale="en-US">
        <Meter.Label>Cellar temperature</Meter.Label>
        <Meter.Value />
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
    </div>
  );
}
