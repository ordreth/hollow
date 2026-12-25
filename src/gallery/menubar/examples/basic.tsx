import { useState } from "react";
import { Menubar } from "../../../menubar";
import "../../../menubar/menubar.css";
import { springPopup } from "../../../menubar/motion";

const menus = [
  { name: "File", items: ["New roll", "Open contact sheet", "Save negatives"] },
  { name: "Edit", items: ["Undo exposure", "Crop", "Dodge and burn"] },
  { name: "View", items: ["Grain", "Under the loupe"] },
];

export default function Darkroom() {
  const [done, setDone] = useState("Nothing developed yet");
  return (
    <div className="menubar-room">
      <Menubar.Root aria-label="Darkroom">
        {menus.map(({ name, items }) => (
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
