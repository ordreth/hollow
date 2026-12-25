import { Compass, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { DropdownMenu } from "../../../dropdown-menu";
import { ChevronIcon } from "../../../dropdown-menu/icons";
import { springPopup } from "../../../dropdown-menu/motion";

const actions = [
  ["Rename", Pencil],
  ["Duplicate", Copy],
  ["Plot a course", Compass],
] as const;

export default function VoyageActions() {
  const [done, setDone] = useState("Nothing done yet");
  return (
    <div className="log">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<ChevronIcon />}>Voyage</DropdownMenu.Trigger>
        <DropdownMenu.Content render={springPopup}>
          {actions.map(([name, Icon]) => (
            <DropdownMenu.Item key={name} leading={<Icon />} onClick={() => setDone(`${name}: done`)}>
              {name}
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator />
          <DropdownMenu.Item className="danger" leading={<Trash2 />} onClick={() => setDone("Voyage scuttled")}>
            Scuttle
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <output>{done}</output>
    </div>
  );
}
