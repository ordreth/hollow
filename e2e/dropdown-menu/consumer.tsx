import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";
import { CheckIcon, ChevronIcon, SubmenuIcon } from "@ordreth/hollow/dropdown-menu/icons";
import { springPopup } from "@ordreth/hollow/dropdown-menu/motion";
import { useState } from "react";

const long = "DropdownMenu entry with words enough to be wider than a narrow screen, and then a few more of them";
const crowd = Array.from({ length: 500 }, (_, index) => `DropdownMenu no. ${index}`);

export default function DropdownMenuPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<ChevronIcon />}>DropdownMenu plain</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>DropdownMenu item</DropdownMenu.Item>
          <DropdownMenu.LinkItem href="#dropdown-menu">DropdownMenu link</DropdownMenu.LinkItem>
          <DropdownMenu.CheckboxItem defaultChecked indicator={<CheckIcon />}>
            DropdownMenu check
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Separator />
          <DropdownMenu.Submenu>
            <DropdownMenu.SubmenuTrigger icon={<SubmenuIcon />}>DropdownMenu more</DropdownMenu.SubmenuTrigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item>{long}</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Submenu>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger className="rounded-none">DropdownMenu styled</DropdownMenu.Trigger>
        <DropdownMenu.Content className="p-4" render={springPopup}>
          <DropdownMenu.Item>DropdownMenu spring</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <button type="button" onClick={() => setMany(!many)}>
        DropdownMenu crowd
      </button>
      {many && (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>DropdownMenu long</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            {crowd.map((name) => (
              <DropdownMenu.Item key={name}>{name}</DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      )}
    </>
  );
}
