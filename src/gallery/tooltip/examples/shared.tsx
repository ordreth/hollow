import { Play, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Tooltip } from "../../../tooltip";
import { springPopup } from "../../../tooltip/motion";

const controls = [
  ["Shuffle", "Shuffle the queue", Shuffle],
  ["Previous", "Previous: Low Water", SkipBack],
  ["Play", "Play", Play],
  ["Next", "Next: The Long Swell at Night", SkipForward],
  ["Mute", "Mute", Volume2],
] as const;

// what joins triggers to a tooltip that is not around them
const player = Tooltip.createHandle<string>();

export default function Player() {
  return (
    <Tooltip.Provider>
      <div className="dock dock-player">
        {controls.map(([name, words, Icon]) => (
          <Tooltip.Trigger key={name} handle={player} payload={words} aria-label={words}>
            <Icon aria-hidden="true" />
          </Tooltip.Trigger>
        ))}
      </div>
      <Tooltip.Root handle={player}>
        {({ payload }) => (
          <Tooltip.Content sideOffset={10} render={springPopup}>
            <Tooltip.Arrow />
            <Tooltip.Viewport>{payload}</Tooltip.Viewport>
          </Tooltip.Content>
        )}
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
