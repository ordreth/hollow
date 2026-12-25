import { useState } from "react";
import { ContextMenu } from "../../../context-menu";
import { CheckIcon } from "../../../context-menu/icons";
import { springPopup } from "../../../context-menu/motion";

const seasons = ["Spring", "Summer", "Autumn"];

export default function GardenBed() {
  const [labels, setLabels] = useState(true);
  const [path, setPath] = useState(false);
  const [season, setSeason] = useState("Spring");
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="bed" role="group" aria-label="Garden bed" data-season={season}>
        <svg viewBox="0 0 220 130" aria-hidden="true">
          <rect className="soil" x="8" y="8" width="204" height="114" rx="14" />
          {path && <path className="path" d="M8 66 C 60 40, 150 96, 212 62" />}
          {[36, 84, 132, 180].map((x) => (
            <g key={x} className="plant" transform={`translate(${x} 44)`}>
              <path d="M0 14V0M0 5c-10 0-12-8-12-8 10-2 12 8 12 8Zm0-3c10 0 12-8 12-8-10-2-12 8-12 8Z" />
              {labels && <path className="stake" d="M-7 44h14v10H-7zM0 54v10" />}
            </g>
          ))}
        </svg>
        <span>
          {season}
          {path ? ", with a path" : ""}
          {labels ? ", labelled" : ""}
        </span>
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="View of the bed" render={springPopup}>
        <ContextMenu.CheckboxItem checked={labels} onCheckedChange={setLabels} indicator={<CheckIcon />}>
          Labels
        </ContextMenu.CheckboxItem>
        <ContextMenu.CheckboxItem checked={path} onCheckedChange={setPath} indicator={<CheckIcon />}>
          Stepping path
        </ContextMenu.CheckboxItem>
        <ContextMenu.Separator />
        <ContextMenu.RadioGroup value={season} onValueChange={setSeason}>
          <ContextMenu.GroupLabel>Season</ContextMenu.GroupLabel>
          {seasons.map((name) => (
            <ContextMenu.RadioItem key={name} value={name} indicator={<CheckIcon />}>
              {name}
            </ContextMenu.RadioItem>
          ))}
        </ContextMenu.RadioGroup>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
