import { Flame, MapPin, Star } from "lucide-react";
import type { CSSProperties } from "react";
import { Toggle } from "../../../toggle";
import "../../../toggle/toggle.css";

export default function Route() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "0.75rem" }}>
      <Toggle defaultPressed>
        <MapPin aria-hidden="true" />
        Pin the route
      </Toggle>
      {/* a sign alone needs a name */}
      <Toggle aria-label="Favourite cave">
        <Star aria-hidden="true" />
      </Toggle>
      <Toggle aria-label="Signal flare" style={{ "--toggle-size": "3.5rem", borderRadius: "50%" } as CSSProperties}>
        <Flame aria-hidden="true" size="1.5rem" />
      </Toggle>
    </div>
  );
}
