import { Mountain, Tent, Waves } from "lucide-react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";

const stops = [
  { value: "camp", name: "Surface camp", Sign: Tent },
  { value: "ledge", name: "Long ledge", Sign: Mountain },
  { value: "sump", name: "The sump", Sign: Waves },
];

export default function Stops() {
  return (
    <ToggleGroup.Root orientation="vertical" defaultValue={["camp"]} aria-label="Where to rest">
      {stops.map(({ value, name, Sign }) => (
        <ToggleGroup.Item key={value} value={value} style={{ justifyContent: "start" }}>
          <Sign aria-hidden="true" />
          {name}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
