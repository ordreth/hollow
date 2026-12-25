import { Menubar } from "@ordreth/hollow/menubar";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/menubar/icons";
import { springPopup } from "@ordreth/hollow/menubar/motion";
import { useState } from "react";

const long = "Menubar entry with words enough to be wider than a narrow screen, and then a few more of them";
const crowd = Array.from({ length: 500 }, (_, index) => `Menubar no. ${index}`);

export default function MenubarPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <Menubar.Root aria-label="Menubar main">
        <Menubar.Menu>
          <Menubar.Trigger>Menubar plain</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Menubar item</Menubar.Item>
            <Menubar.LinkItem href="#menubar">Menubar link</Menubar.LinkItem>
            <Menubar.CheckboxItem defaultChecked indicator={<CheckIcon />}>
              Menubar check
            </Menubar.CheckboxItem>
            <Menubar.Separator />
            <Menubar.Submenu>
              <Menubar.SubmenuTrigger icon={<SubmenuIcon />}>Menubar more</Menubar.SubmenuTrigger>
              <Menubar.Content>
                <Menubar.Item>{long}</Menubar.Item>
              </Menubar.Content>
            </Menubar.Submenu>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger className="rounded-none">Menubar styled</Menubar.Trigger>
          <Menubar.Content className="p-4" render={springPopup}>
            <Menubar.Item>Menubar spring</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>

      <button type="button" onClick={() => setMany(!many)}>
        Menubar crowd
      </button>
      {many && (
        <Menubar.Root aria-label="Menubar full">
          <Menubar.Menu>
            <Menubar.Trigger>Menubar long</Menubar.Trigger>
            <Menubar.Content>
              {crowd.map((name) => (
                <Menubar.Item key={name}>{name}</Menubar.Item>
              ))}
            </Menubar.Content>
          </Menubar.Menu>
        </Menubar.Root>
      )}
    </>
  );
}
