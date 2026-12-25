import { Tooltip } from "../../../tooltip";

const when = "High water at 14:20";
const depth = "2.4 m and rising";

export default function Tide() {
  return (
    <Tooltip.Root trackCursorAxis="x">
      <Tooltip.Trigger className="tide" delay={0} closeOnClick={false} aria-label={`${when}, ${depth}`}>
        {when}
      </Tooltip.Trigger>
      <Tooltip.Content sideOffset={10}>
        <Tooltip.Arrow />
        {depth}
      </Tooltip.Content>
    </Tooltip.Root>
  );
}
