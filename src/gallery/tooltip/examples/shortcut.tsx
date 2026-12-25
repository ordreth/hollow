import { Save, Search } from "lucide-react";
import { Tooltip } from "../../../tooltip";

export default function Shortcuts() {
  return (
    <div className="dock">
      <Tooltip.Root>
        {/* a link stays a link: render decides the element */}
        <Tooltip.Trigger
          aria-label="Search the docs"
          aria-keyshortcuts="Control+K"
          render={<a href="#/tooltip" className="chip" />}
          onClick={(event) => event.preventDefault()}
        >
          <Search aria-hidden="true" />
        </Tooltip.Trigger>
        <Tooltip.Content side="bottom">
          <Tooltip.Arrow />
          Search the docs <kbd>Ctrl K</kbd>
        </Tooltip.Content>
      </Tooltip.Root>
      <Tooltip.Root>
        <Tooltip.Trigger aria-label="Save draft" aria-keyshortcuts="Control+S">
          <Save aria-hidden="true" />
        </Tooltip.Trigger>
        <Tooltip.Content side="bottom">
          <Tooltip.Arrow />
          Save draft <kbd>Ctrl S</kbd>
        </Tooltip.Content>
      </Tooltip.Root>
    </div>
  );
}
