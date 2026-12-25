import { Separator } from "../../../separator";
import "../../../separator/separator.css";

export default function Kit() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
      <button type="button">Coil the rope</button>
      <button type="button">Check the knots</button>
      {/* between two groups of controls: it takes no Tab stop of its own */}
      <Separator orientation="vertical" style={{ marginInline: "0.5rem" }} />
      <button type="button">Sound the horn</button>
    </div>
  );
}
