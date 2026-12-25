import { Flag, Lightbulb, Radio, Send } from "lucide-react";
import { useState } from "react";
import { DropdownMenu } from "../../../dropdown-menu";
import { SubmenuIcon } from "../../../dropdown-menu/icons";
import { springPopup } from "../../../dropdown-menu/motion";

export default function SendChart() {
  const [sent, setSent] = useState("Not sent");
  const send = (how: string) => () => setSent(`Sent by ${how}`);
  return (
    <div className="log">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<Send />}>Send the chart</DropdownMenu.Trigger>
        <DropdownMenu.Content render={springPopup}>
          <DropdownMenu.Item leading={<Flag />} onClick={send("flags")}>
            By flags
          </DropdownMenu.Item>
          <DropdownMenu.Item leading={<Lightbulb />} onClick={send("lamp")}>
            By lamp
          </DropdownMenu.Item>
          <DropdownMenu.Submenu>
            <DropdownMenu.SubmenuTrigger leading={<Radio />} icon={<SubmenuIcon />}>
              By radio
            </DropdownMenu.SubmenuTrigger>
            <DropdownMenu.Content render={springPopup}>
              <DropdownMenu.Item onClick={send("channel 16")}>Channel 16</DropdownMenu.Item>
              <DropdownMenu.Submenu>
                <DropdownMenu.SubmenuTrigger icon={<SubmenuIcon />}>Working channels</DropdownMenu.SubmenuTrigger>
                <DropdownMenu.Content render={springPopup}>
                  <DropdownMenu.Item onClick={send("channel 72")}>Channel 72</DropdownMenu.Item>
                  <DropdownMenu.Item onClick={send("channel 77")}>Channel 77</DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Submenu>
            </DropdownMenu.Content>
          </DropdownMenu.Submenu>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <output>{sent}</output>
    </div>
  );
}
