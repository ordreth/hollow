import { Tooltip } from "@base-ui/react/tooltip";
import { Moon, ScanLine, Search, Sun } from "lucide-react";
import type { ReactElement } from "react";
import { GITHUB } from "../links";
import { toggleScheme, useScheme } from "../theme";
import { GithubIcon } from "./GithubIcon";

const shortcut = /Mac|iP(hone|ad)/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K";

function Tip({ says, children }: { says: string; children: ReactElement }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner className="tip-positioner" side="bottom" sideOffset={10}>
          <Tooltip.Popup className="tip">{says}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

type Props = { xray: boolean; onXray: () => void; onSearch: () => void };

/** The far end of the header: search, x-ray, light or dark, and the repository, in one bar. */
export function Tools({ xray, onXray, onSearch }: Props) {
  const scheme = useScheme();
  return (
    <div className="tools">
      <Tooltip.Provider delay={300}>
        <button type="button" className="tool tool-search" onClick={onSearch}>
          <Search aria-hidden="true" />
          <span>Search</span> <kbd>{shortcut}</kbd>
        </button>
        <Tip says="Name every part (Shift X)">
          <button type="button" className="tool tool-xray" aria-label="X-ray" aria-pressed={xray} onClick={onXray}>
            <ScanLine aria-hidden="true" />
            <span>X-ray</span>
          </button>
        </Tip>
        <Tip says={scheme === "dark" ? "Switch to light" : "Switch to dark"}>
          <button
            type="button"
            className="tool tool-scheme"
            aria-label={scheme === "dark" ? "Light" : "Dark"}
            onClick={(event) => toggleScheme(event.clientX, event.clientY)}
          >
            <Sun aria-hidden="true" />
            <Moon aria-hidden="true" />
          </button>
        </Tip>
        <Tip says="Hollow UI on GitHub">
          <a className="tool" href={GITHUB} aria-label="Hollow UI on GitHub">
            <GithubIcon />
          </a>
        </Tip>
      </Tooltip.Provider>
    </div>
  );
}
