import { Separator } from "../../../separator";
import "../../../separator/separator.css";

export default function Strata() {
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "min(18rem, 65vw)", textAlign: "center" }}>
      <span>Topsoil</span>
      <Separator style={{ borderBlockStartStyle: "dashed" }} />
      <span>Limestone</span>
      <Separator style={{ borderBlockStartWidth: 4, borderColor: "var(--ui-accent)" }} />
      <span>Granite</span>
      {/* a flourish that divides nothing: keep it from being read */}
      <Separator aria-hidden="true" style={{ borderBlockStartStyle: "dotted", borderBlockStartWidth: 4 }} />
    </div>
  );
}
