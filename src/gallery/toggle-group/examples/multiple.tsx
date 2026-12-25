import { useState } from "react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";

const layers = ["Water", "Ropes", "Air flow"];

export default function Layers() {
  const [shown, setShown] = useState(["Water"]);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "0.75rem", padding: "1rem" }}>
      <ToggleGroup.Root multiple aria-label="Map layers" value={shown} onValueChange={setShown}>
        {layers.map((layer) => (
          <ToggleGroup.Item key={layer} value={layer}>
            {layer}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      <output>{shown.length ? `Shown: ${shown.join(", ")}.` : "A bare map."}</output>
    </div>
  );
}
