import { BookOpen, LibraryBig } from "lucide-react";
import { Menubar } from "../../../menubar";
import "../../../menubar/menubar.css";
import { SubmenuIcon } from "../../../menubar/icons";
import { springPopup } from "../../../menubar/motion";

export default function ReadingRoom() {
  return (
    <Menubar.Root aria-label="Reading room">
      <Menubar.Menu>
        <Menubar.Trigger>Catalogue</Menubar.Trigger>
        <Menubar.Content render={springPopup}>
          <Menubar.Item leading={<BookOpen />}>Find a book</Menubar.Item>
          <Menubar.Submenu>
            <Menubar.SubmenuTrigger leading={<LibraryBig />} icon={<SubmenuIcon />}>
              Shelves
            </Menubar.SubmenuTrigger>
            <Menubar.Content render={springPopup}>
              <Menubar.Item>Tides and currents</Menubar.Item>
              <Menubar.Item>Knots</Menubar.Item>
              <Menubar.Item>Weather lore</Menubar.Item>
            </Menubar.Content>
          </Menubar.Submenu>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Help</Menubar.Trigger>
        <Menubar.Content render={springPopup}>
          <Menubar.LinkItem href="#/menubar">About the reading room</Menubar.LinkItem>
          <Menubar.LinkItem href="#/dropdown-menu">A menu by itself</Menubar.LinkItem>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
