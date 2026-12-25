import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { ToggleGroup } from "../../toggle-group";
import { Toolbar } from "../../toolbar";
import { Code } from "../ui/Code";
import { Choice, Toggle as Flag } from "../ui/Controls";

const orientations = ["horizontal", "vertical"] as const;
const inks = ["Cyan", "Magenta", "Yellow"];

export function Playground() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [on, setOn] = useState({ surface: true, loop: true, disabled: false, rtl: false });
  const [used, setUsed] = useState("");
  const flip = (key: keyof typeof on) => (next: boolean) => setOn({ ...on, [key]: next });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const flags = [
    orientation === "vertical" && 'orientation="vertical"',
    !on.loop && "loopFocus={false}",
    on.disabled && "disabled",
  ].filter(Boolean);
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Toolbar } from "@ordreth/hollow/toolbar";',
    on.surface && 'import "@ordreth/hollow/toolbar/toolbar.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    `<Toolbar.Root aria-label="Press tools"${flags.map((flag) => ` ${flag}`).join("")}>`,
    '  <Toolbar.Group aria-label="Sheet">',
    "    <Toolbar.Button>Print</Toolbar.Button>",
    "    <Toolbar.Button>Proof</Toolbar.Button>",
    "  </Toolbar.Group>",
    "  <Toolbar.Separator />",
    '  <Toolbar.Input aria-label="Copies" defaultValue="40" />',
    '  <Toolbar.Link href="/paper">Paper guide</Toolbar.Link>',
    "</Toolbar.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage toolbar-stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="toolbar-scene" dir={on.rtl ? "rtl" : "ltr"}>
            <Toolbar.Root
              {...bare}
              aria-label="Press tools"
              orientation={orientation}
              loopFocus={on.loop}
              disabled={on.disabled}
            >
              <ToggleGroup.Root multiple aria-label="Inks" orientation={orientation} defaultValue={["Cyan"]}>
                {inks.map((ink) => (
                  <ToggleGroup.Item key={ink} value={ink}>
                    {ink}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
              <Toolbar.Separator {...bare} />
              <Toolbar.Group {...bare} aria-label="Sheet">
                {["Print", "Proof"].map((name) => (
                  <Toolbar.Button {...bare} key={name} onClick={() => setUsed(name)}>
                    {name}
                  </Toolbar.Button>
                ))}
              </Toolbar.Group>
              <Toolbar.Separator {...bare} />
              <Toolbar.Input {...bare} aria-label="Copies" defaultValue="40" size={4} style={{ width: "5rem" }} />
              <Toolbar.Link {...bare} href="#/toolbar">
                Paper guide
              </Toolbar.Link>
            </Toolbar.Root>
            <output>{used ? `${used} pressed` : "Nothing pressed yet"}</output>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <Choice label="Orientation" value={orientation} options={orientations} onChange={setOrientation} />
        <fieldset>
          <legend>Layers and states</legend>
          <Flag label="Surface" on={on.surface} onChange={flip("surface")} />
          <Flag label="Loop focus" on={on.loop} onChange={flip("loop")} />
          <Flag label="Disabled" on={on.disabled} onChange={flip("disabled")} />
          <Flag label="Right to left" on={on.rtl} onChange={flip("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
