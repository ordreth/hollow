import { Anchor, AppWindow, ListFilter } from "lucide-react";
import { DropdownMenu } from "../../../dropdown-menu";
import { ChevronIcon } from "../../../dropdown-menu/icons";
import { springPopup } from "../../../dropdown-menu/motion";

export default function HarbourOffice() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger icon={<ChevronIcon />}>Harbour office</DropdownMenu.Trigger>
      <DropdownMenu.Content render={springPopup}>
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>Go ashore</DropdownMenu.GroupLabel>
          <DropdownMenu.LinkItem href="#/select" leading={<Anchor />}>
            Select
          </DropdownMenu.LinkItem>
          <DropdownMenu.LinkItem href="#/combobox" leading={<ListFilter />}>
            Combobox
          </DropdownMenu.LinkItem>
          <DropdownMenu.LinkItem href="#/dialog" leading={<AppWindow />}>
            Dialog
          </DropdownMenu.LinkItem>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
