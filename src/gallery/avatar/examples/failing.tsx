import { useState } from "react";
import { Avatar } from "../../../avatar";
import "../../../avatar/avatar.css";

// drawn here: an example asks nothing of another host
const face = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" fill="#8f2d56"/>
  <path d="M14 96c2-22 16-32 34-32s32 10 34 32z" fill="#ffd166"/>
  <circle cx="48" cy="46" r="20" fill="#c98f6b"/>
  <path d="M25 44c0-16 10-25 23-25s23 9 23 25z" fill="#06d6a0"/>
  <circle cx="48" cy="28" r="6" fill="#fff"/>
  <path d="M38 49h6m8 0h6M42 59h12" stroke="#1b1f4b" stroke-width="3" fill="none"/>
</svg>`)}`;

export default function Lost() {
  const [torn, setTorn] = useState(false);
  const [status, setStatus] = useState("idle");
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "0.75rem" }}>
      <Avatar.Root style={{ width: "5rem", height: "5rem", fontSize: "1.75rem" }}>
        {/* three bytes of nothing: no picture can be made of them */}
        <Avatar.Image
          src={torn ? "data:image/png;base64,AAAA" : face}
          alt="Juno Vale"
          onLoadingStatusChange={setStatus}
        />
        <Avatar.Fallback aria-label="Juno Vale">JV</Avatar.Fallback>
      </Avatar.Root>
      <button type="button" onClick={() => setTorn(!torn)}>
        {torn ? "Mend the photo" : "Tear the photo"}
      </button>
      <output>Photo: {status}.</output>
    </div>
  );
}
