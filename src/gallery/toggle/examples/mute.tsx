import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { Toggle } from "../../../toggle";
import "../../../toggle/toggle.css";

export default function Radio() {
  const [muted, setMuted] = useState(false);
  const Sign = muted ? VolumeX : Volume2;
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "0.75rem", padding: "1rem" }}>
      {/* the sign may change; the name may not, or a screen reader hears "Unmute, pressed" */}
      <Toggle aria-label="Mute the radio" pressed={muted} onPressedChange={setMuted}>
        <Sign aria-hidden="true" />
      </Toggle>
      <output>{muted ? "Radio muted." : "Radio on."}</output>
    </div>
  );
}
