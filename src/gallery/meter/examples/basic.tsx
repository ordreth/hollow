import { Meter } from "../../../meter";

export default function Storage() {
  return (
    <Meter.Root value={64}>
      <Meter.Label>Storage used</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}
