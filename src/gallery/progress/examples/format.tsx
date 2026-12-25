import { Progress } from "../../../progress";

const width = { width: "14rem" };

export default function Copying() {
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {/* what is shown and what is said are written apart */}
      <Progress.Root style={width} value={3} max={8} getAriaValueText={() => "3 of 8 files"}>
        <Progress.Label>Files copied</Progress.Label>
        <Progress.Value>{(_, value) => `${value} of 8`}</Progress.Value>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root style={width} value={340} max={512} format={{ style: "unit", unit: "megabyte" }} locale="en-US">
        <Progress.Label>Photos sent</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </div>
  );
}
