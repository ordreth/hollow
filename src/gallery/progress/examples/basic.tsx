import { Progress } from "../../../progress";

export default function Maps() {
  return (
    <Progress.Root value={40}>
      <Progress.Label>Downloading maps</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
