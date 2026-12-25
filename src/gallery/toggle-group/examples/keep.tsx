import { useState } from "react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";

export default function Survey() {
  const [view, setView] = useState(["Chart"]);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "0.75rem", padding: "1rem" }}>
      <ToggleGroup.Root
        aria-label="Survey view"
        value={view}
        onValueChange={(next) => {
          // never none: releasing the pressed one is ignored
          if (next.length) setView(next);
        }}
      >
        <ToggleGroup.Item value="Chart">Chart</ToggleGroup.Item>
        <ToggleGroup.Item value="Table">Table</ToggleGroup.Item>
        <ToggleGroup.Item value="Profile">Profile</ToggleGroup.Item>
      </ToggleGroup.Root>
      <output>Looking at: {view[0]}.</output>
    </div>
  );
}
