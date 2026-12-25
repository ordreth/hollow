import { Progress } from "../../../progress";

export default function Search() {
  return (
    <Progress.Root value={null} getAriaValueText={() => "Still looking"}>
      <Progress.Label>Looking for the ship</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
