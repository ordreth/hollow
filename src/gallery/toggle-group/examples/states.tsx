import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";

export default function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", padding: "0 1rem" }}>
      <ToggleGroup.Root aria-label="Tunnels" defaultValue={["East"]}>
        <ToggleGroup.Item value="East">East</ToggleGroup.Item>
        {/* the arrows pass over it */}
        <ToggleGroup.Item value="Flooded" disabled>
          Flooded
        </ToggleGroup.Item>
        <ToggleGroup.Item value="West">West</ToggleGroup.Item>
      </ToggleGroup.Root>
      <ToggleGroup.Root aria-label="Winter pumps" disabled defaultValue={["Low"]}>
        <ToggleGroup.Item value="Low">Low</ToggleGroup.Item>
        <ToggleGroup.Item value="High">High</ToggleGroup.Item>
      </ToggleGroup.Root>
    </div>
  );
}
