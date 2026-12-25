import { useState } from "react";
import { Menubar } from "../../../menubar";
import "../../../menubar/menubar.css";
import { springPopup } from "../../../menubar/motion";

const rooms = [
  { name: "Letters", items: ["Sort", "Stamp", "Send"] },
  { name: "Parcels", items: ["Weigh", "Wrap", "Label"] },
  { name: "Telegrams", items: ["Tap out", "File a copy"] },
];

export default function PostRoom() {
  const [done, setDone] = useState("The bell is quiet");
  return (
    <div className="menubar-room">
      {/* down the side, the menus open beside their words and the up and down arrows move */}
      <Menubar.Root orientation="vertical" aria-label="Post room">
        {rooms.map(({ name, items }) => (
          <Menubar.Menu key={name}>
            <Menubar.Trigger>{name}</Menubar.Trigger>
            <Menubar.Content render={springPopup}>
              {items.map((item) => (
                <Menubar.Item key={item} onClick={() => setDone(item)}>
                  {item}
                </Menubar.Item>
              ))}
            </Menubar.Content>
          </Menubar.Menu>
        ))}
      </Menubar.Root>
      <output>{done}</output>
    </div>
  );
}
