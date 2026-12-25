import { User } from "lucide-react";
import { Avatar } from "../../../avatar";
import "../../../avatar/avatar.css";

// drawn here: an example asks nothing of another host
const face = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" fill="#3a4fd8"/>
  <path d="M14 96c2-22 16-32 34-32s32 10 34 32z" fill="#06d6a0"/>
  <circle cx="48" cy="46" r="20" fill="#f2c4a0"/>
  <path d="M25 44c0-16 10-25 23-25s23 9 23 25z" fill="#ffd166"/>
  <circle cx="48" cy="28" r="6" fill="#fff"/>
  <path d="M38 49h6m8 0h6M41 58q7 5 14 0" stroke="#1b1f4b" stroke-width="3" fill="none"/>
</svg>`)}`;

export default function Crew() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
      <Avatar.Root>
        <Avatar.Image src={face} alt="Mira Stone" />
        <Avatar.Fallback aria-label="Mira Stone">MS</Avatar.Fallback>
      </Avatar.Root>
      {/* no picture: initials, named after the person */}
      <Avatar.Root>
        <Avatar.Fallback aria-label="Ode Fell">OF</Avatar.Fallback>
      </Avatar.Root>
      {/* no initials either: a sign */}
      <Avatar.Root>
        <Avatar.Fallback aria-label="Unknown caver">
          <User aria-hidden="true" />
        </Avatar.Fallback>
      </Avatar.Root>
    </div>
  );
}
