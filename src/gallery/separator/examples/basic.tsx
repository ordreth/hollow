import { Separator } from "../../../separator";
import "../../../separator/separator.css";

export default function Entrance() {
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "min(18rem, 65vw)", textAlign: "center" }}>
      <strong>Blackwater shaft</strong>
      <Separator />
      {/* upright ones take the height of their row */}
      <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem" }}>
        <span>120 m deep</span>
        <Separator orientation="vertical" />
        <span>6 °C</span>
        <Separator orientation="vertical" />
        <span>3 pitches</span>
      </div>
    </div>
  );
}
