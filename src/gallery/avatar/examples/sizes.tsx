import type { CSSProperties } from "react";
import { Avatar } from "../../../avatar";
import "../../../avatar/avatar.css";

const sizes = ["1.75rem", "2.5rem", "4rem", "6rem"];
const size = (value: string) => ({ "--avatar-size": value }) as CSSProperties;
const names = ["Ada Flint", "Bo Marl", "Cy Shale"];

export default function Sizes() {
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "1.25rem" }}>
      {/* one variable: the circle and its letters grow together */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "end", gap: "0.75rem" }}>
        {sizes.map((value) => (
          <Avatar.Root key={value} style={size(value)}>
            <Avatar.Fallback aria-label={`Kit Slate at ${value}`}>KS</Avatar.Fallback>
          </Avatar.Root>
        ))}
      </div>
      {/* a team: the overlap is the app's, and the last one counts the rest */}
      <div style={{ display: "flex" }}>
        {names.map((name, index) => (
          <Avatar.Root key={name} style={{ marginInlineStart: index ? "-0.6rem" : 0 }}>
            <Avatar.Fallback aria-label={name}>{name.replace(/[^A-Z]/g, "")}</Avatar.Fallback>
          </Avatar.Root>
        ))}
        <Avatar.Root style={{ marginInlineStart: "-0.6rem" }}>
          <Avatar.Fallback aria-label="4 more cavers">+4</Avatar.Fallback>
        </Avatar.Root>
      </div>
      {/* beside the name it says nothing new: keep it from being read twice */}
      <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: 0 }}>
        <Avatar.Root aria-hidden="true">
          <Avatar.Fallback>RS</Avatar.Fallback>
        </Avatar.Root>
        Rin Sandstone leads the dive
      </p>
    </div>
  );
}
