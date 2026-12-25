import { useState } from "react";
import { Menubar } from "../../../menubar";
import "../../../menubar/menubar.css";
import { CheckIcon } from "../../../menubar/icons";
import { springPopup } from "../../../menubar/motion";

const moods = ["Dawn", "Noon", "Dusk"];

export default function Lighting() {
  const [spot, setSpot] = useState(true);
  const [footlights, setFootlights] = useState(false);
  const [mood, setMood] = useState("Dusk");
  return (
    <div className="menubar-room">
      <Menubar.Root aria-label="Stage lighting">
        <Menubar.Menu>
          <Menubar.Trigger>Lamps</Menubar.Trigger>
          <Menubar.Content render={springPopup}>
            <Menubar.CheckboxItem checked={spot} onCheckedChange={setSpot} indicator={<CheckIcon />}>
              Spotlight
            </Menubar.CheckboxItem>
            <Menubar.CheckboxItem checked={footlights} onCheckedChange={setFootlights} indicator={<CheckIcon />}>
              Footlights
            </Menubar.CheckboxItem>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Mood</Menubar.Trigger>
          <Menubar.Content render={springPopup}>
            <Menubar.RadioGroup value={mood} onValueChange={setMood}>
              <Menubar.GroupLabel>Time of day</Menubar.GroupLabel>
              {moods.map((name) => (
                <Menubar.RadioItem key={name} value={name} indicator={<CheckIcon />}>
                  {name}
                </Menubar.RadioItem>
              ))}
            </Menubar.RadioGroup>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <svg className="menubar-stage-set" viewBox="0 0 220 130" aria-hidden="true" data-mood={mood}>
        <rect className="backdrop" x="8" y="8" width="204" height="96" rx="12" />
        {spot && <path className="beam" d="M110 8 76 104h68Z" />}
        <path className="boards" d="M8 104h204v18H8z" />
        {footlights && [40, 75, 110, 145, 180].map((x) => <circle key={x} className="lamp" cx={x} cy="113" r="5" />)}
      </svg>
    </div>
  );
}
