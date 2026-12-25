import { Move, Sprout } from "lucide-react";
import { useState } from "react";
import { ContextMenu } from "../../../context-menu";
import { SubmenuIcon } from "../../../context-menu/icons";
import { springPopup } from "../../../context-menu/motion";

export default function Seedling() {
  const [place, setPlace] = useState("on the windowsill");
  const move = (to: string) => () => setPlace(to);
  return (
    <div className="bench">
      <ContextMenu.Root>
        <ContextMenu.Trigger className="plot" role="group" aria-label="Seedling">
          <b aria-hidden="true">🌱</b>
          The seedling is {place}
        </ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Seedling actions" render={springPopup}>
          <ContextMenu.Item leading={<Sprout />} onClick={move("thinned out, on the windowsill")}>
            Thin out
          </ContextMenu.Item>
          <ContextMenu.Submenu>
            <ContextMenu.SubmenuTrigger leading={<Move />} icon={<SubmenuIcon />}>
              Move to
            </ContextMenu.SubmenuTrigger>
            <ContextMenu.Content render={springPopup}>
              <ContextMenu.Item onClick={move("in the cold frame")}>Cold frame</ContextMenu.Item>
              <ContextMenu.Submenu>
                <ContextMenu.SubmenuTrigger icon={<SubmenuIcon />}>Greenhouse</ContextMenu.SubmenuTrigger>
                <ContextMenu.Content render={springPopup}>
                  <ContextMenu.Item onClick={move("on the top shelf")}>Top shelf</ContextMenu.Item>
                  <ContextMenu.Item onClick={move("under the bench")}>Under the bench</ContextMenu.Item>
                </ContextMenu.Content>
              </ContextMenu.Submenu>
            </ContextMenu.Content>
          </ContextMenu.Submenu>
        </ContextMenu.Content>
      </ContextMenu.Root>
    </div>
  );
}
