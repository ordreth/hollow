import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { useState } from "react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";

const sides = [
  { side: "left", label: "Align left", Sign: AlignLeft },
  { side: "center", label: "Align center", Sign: AlignCenter },
  { side: "right", label: "Align right", Sign: AlignRight },
] as const;
type Side = (typeof sides)[number]["side"];

export default function Heading() {
  const [value, setValue] = useState<Side[]>(["left"]);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "1rem", width: "min(18rem, 100%)", padding: "1rem" }}>
      <ToggleGroup.Root aria-label="Text alignment" value={value} onValueChange={setValue}>
        {sides.map(({ side, label, Sign }) => (
          <ToggleGroup.Item key={side} value={side} aria-label={label}>
            <Sign aria-hidden="true" />
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      {/* pressing the pressed one releases it: the list is then empty */}
      <p style={{ width: "100%", textAlign: value[0] ?? "start" }}>Notes from the third chamber</p>
    </div>
  );
}
