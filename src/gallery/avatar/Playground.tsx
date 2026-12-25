import { Bone } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Avatar } from "../../avatar";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";
import { portrait, torn } from "./portraits";

const photos = ["Loads", "Torn", "None"] as const;
const sizes = ["2.5rem", "5rem", "8rem"] as const;
const waits = ["0", "600", "2000"] as const;

export function Playground() {
  const [photo, setPhoto] = useState<(typeof photos)[number]>("Loads");
  const [size, setSize] = useState<(typeof sizes)[number]>("8rem");
  const [wait, setWait] = useState<(typeof waits)[number]>("0");
  const [on, setOn] = useState({ surface: true, sign: false, square: false });
  const [status, setStatus] = useState("idle");
  const flip = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off this one only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const look = { "--avatar-size": size, ...(on.square && { borderRadius: "22%" }) } as CSSProperties;
  const src = photo === "Loads" ? portrait : torn;

  const code = [
    'import { Avatar } from "@ordreth/hollow/avatar";',
    on.sign && 'import { Bone } from "lucide-react";',
    on.surface && 'import "@ordreth/hollow/avatar/avatar.css";',
    "",
    `<Avatar.Root style={{ "--avatar-size": "${size}"${on.square ? ', borderRadius: "22%"' : ""} }}>`,
    photo !== "None" && '  <Avatar.Image src={photo} alt="Pip Gypsum" />',
    `  <Avatar.Fallback aria-label="Pip Gypsum"${wait === "0" ? "" : ` delay={${wait}}`}>`,
    on.sign ? '    <Bone aria-hidden="true" />' : "    PG",
    "  </Avatar.Fallback>",
    "</Avatar.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage">
        <div className="avatar-scene">
          <div className="avatar-halo" data-status={photo === "None" ? "idle" : status}>
            {/* a new one for every delay, so that the wait can be seen again */}
            <Avatar.Root key={wait} {...bare} style={look}>
              {photo !== "None" && (
                <Avatar.Image {...bare} src={src} alt="Pip Gypsum" onLoadingStatusChange={setStatus} />
              )}
              <Avatar.Fallback {...bare} aria-label="Pip Gypsum" delay={Number(wait)}>
                {on.sign ? <Bone aria-hidden="true" /> : "PG"}
              </Avatar.Fallback>
            </Avatar.Root>
          </div>
          {/* where the picture stands */}
          <ul className="avatar-lamps" aria-hidden="true">
            {["idle", "loading", "loaded", "error"].map((name) => (
              <li key={name} data-on={(photo === "None" ? "idle" : status) === name || undefined}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="console">
        <Choice label="Photo" value={photo} options={photos} onChange={setPhoto} />
        <Choice label="Size" value={size} options={sizes} onChange={setSize} />
        <Choice label="Delay in ms" value={wait} options={waits} onChange={setWait} />
        <fieldset>
          <legend>Layers and looks</legend>
          <Toggle label="Surface" on={on.surface} onChange={flip("surface")} />
          <Toggle label="Sign for initials" on={on.sign} onChange={flip("sign")} />
          <Toggle label="Square" on={on.square} onChange={flip("square")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
