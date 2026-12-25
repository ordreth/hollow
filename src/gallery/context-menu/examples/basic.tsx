import { Droplets, Scissors, Sun, Trash2 } from "lucide-react";
import { useState } from "react";
import { ContextMenu } from "../../../context-menu";
import { springPopup } from "../../../context-menu/motion";

const care = [
  ["Water", Droplets],
  ["Prune", Scissors],
  ["Turn to the light", Sun],
] as const;

export default function PottingBench() {
  const [done, setDone] = useState("The fern is waiting");
  return (
    <div className="bench">
      <ContextMenu.Root>
        <ContextMenu.Trigger className="plot" role="group" aria-label="Potting bench">
          <b aria-hidden="true">🌿</b>
          Right-click or press and hold the fern
        </ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Fern" render={springPopup}>
          {care.map(([name, Icon]) => (
            <ContextMenu.Item key={name} leading={<Icon />} onClick={() => setDone(`${name}: done`)}>
              {name}
            </ContextMenu.Item>
          ))}
          <ContextMenu.Separator />
          <ContextMenu.Item className="danger" leading={<Trash2 />} onClick={() => setDone("Composted")}>
            Compost
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <output>{done}</output>
    </div>
  );
}
