import { Bold, Italic, Underline } from "lucide-react";
import { Tooltip } from "../../../tooltip";

const styles = [
  ["Bold", Bold],
  ["Italic", Italic],
  ["Underline", Underline],
] as const;

export default function Formatting() {
  return (
    <Tooltip.Provider>
      <div className="dock">
        {styles.map(([name, Icon]) => (
          <Tooltip.Root key={name}>
            {/* the name is on the button: the tooltip only shows it */}
            <Tooltip.Trigger aria-label={name}>
              <Icon aria-hidden="true" />
            </Tooltip.Trigger>
            <Tooltip.Content>
              <Tooltip.Arrow />
              {name}
            </Tooltip.Content>
          </Tooltip.Root>
        ))}
      </div>
    </Tooltip.Provider>
  );
}
