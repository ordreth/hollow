import { ContextMenu } from "@ordreth/hollow/context-menu";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/context-menu/icons";
import { springPopup } from "@ordreth/hollow/context-menu/motion";
import { useState } from "react";

const long = "ContextMenu entry with words enough to be wider than a narrow screen, and then a few more of them";
const crowd = Array.from({ length: 500 }, (_, index) => `ContextMenu no. ${index}`);

export default function ContextMenuPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <ContextMenu.Root>
        <ContextMenu.Trigger>ContextMenu plain</ContextMenu.Trigger>
        <ContextMenu.Content aria-label="ContextMenu plain menu">
          <ContextMenu.Item>ContextMenu item</ContextMenu.Item>
          <ContextMenu.LinkItem href="#context-menu">ContextMenu link</ContextMenu.LinkItem>
          <ContextMenu.CheckboxItem defaultChecked indicator={<CheckIcon />}>
            ContextMenu check
          </ContextMenu.CheckboxItem>
          <ContextMenu.Separator />
          <ContextMenu.Submenu>
            <ContextMenu.SubmenuTrigger icon={<SubmenuIcon />}>ContextMenu more</ContextMenu.SubmenuTrigger>
            <ContextMenu.Content>
              <ContextMenu.Item>{long}</ContextMenu.Item>
            </ContextMenu.Content>
          </ContextMenu.Submenu>
        </ContextMenu.Content>
      </ContextMenu.Root>

      <ContextMenu.Root>
        <ContextMenu.Trigger className="rounded-none">ContextMenu styled</ContextMenu.Trigger>
        <ContextMenu.Content aria-label="ContextMenu styled menu" className="p-4" render={springPopup}>
          <ContextMenu.Item>ContextMenu spring</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>

      <button type="button" onClick={() => setMany(!many)}>
        ContextMenu crowd
      </button>
      {many && (
        <ContextMenu.Root>
          <ContextMenu.Trigger>ContextMenu long</ContextMenu.Trigger>
          <ContextMenu.Content aria-label="ContextMenu long menu">
            {crowd.map((name) => (
              <ContextMenu.Item key={name}>{name}</ContextMenu.Item>
            ))}
          </ContextMenu.Content>
        </ContextMenu.Root>
      )}
    </>
  );
}
