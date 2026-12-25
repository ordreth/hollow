import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Hammer } from "lucide-react";
import { useState } from "react";
import { Menubar } from "../../menubar";
import { CheckIcon, SubmenuIcon } from "../../menubar/icons";
import { springPopup } from "../../menubar/motion";
import { Code } from "../ui/Code";
import { Choice, Toggle as Flag } from "../ui/Controls";

const orientations = ["horizontal", "vertical"] as const;

export function Playground() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [on, setOn] = useState({
    surface: true,
    icons: true,
    motion: true,
    loop: true,
    modal: true,
    disabled: false,
    rtl: false,
  });
  const [used, setUsed] = useState("");
  const flip = (key: keyof typeof on) => (next: boolean) => setOn({ ...on, [key]: next });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const spring = on.motion ? { render: springPopup } : {};
  const rendered = on.motion ? " render={springPopup}" : "";

  const flags = [
    orientation === "vertical" && 'orientation="vertical"',
    !on.loop && "loopFocus={false}",
    !on.modal && "modal={false}",
    on.disabled && "disabled",
  ].filter(Boolean);
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Menubar } from "@ordreth/hollow/menubar";',
    on.surface && 'import "@ordreth/hollow/menubar/menubar.css";',
    on.icons && 'import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/menubar/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/menubar/motion";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    `<Menubar.Root aria-label="Workshop"${flags.map((flag) => ` ${flag}`).join("")}>`,
    "  <Menubar.Menu>",
    "    <Menubar.Trigger>Plank</Menubar.Trigger>",
    `    <Menubar.Content${rendered}>`,
    `      <Menubar.Item${on.icons ? " leading={<Hammer />}" : ""}>Saw to length</Menubar.Item>`,
    "      <Menubar.Submenu>",
    `        <Menubar.SubmenuTrigger${on.icons ? " icon={<SubmenuIcon />}" : ""}>Wood</Menubar.SubmenuTrigger>`,
    `        <Menubar.Content${rendered}>`,
    "          <Menubar.Item>Ash</Menubar.Item>",
    "          <Menubar.Item>Larch</Menubar.Item>",
    "        </Menubar.Content>",
    "      </Menubar.Submenu>",
    "    </Menubar.Content>",
    "  </Menubar.Menu>",
    "  {/* and the others */}",
    "</Menubar.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage menubar-stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="menubar-scene" dir={on.rtl ? "rtl" : "ltr"}>
            <Menubar.Root
              {...bare}
              aria-label="Workshop"
              orientation={orientation}
              loopFocus={on.loop}
              modal={on.modal}
              disabled={on.disabled}
            >
              <Menubar.Menu>
                <Menubar.Trigger {...bare}>Plank</Menubar.Trigger>
                <Menubar.Content {...bare} {...spring} dir={on.rtl ? "rtl" : "ltr"}>
                  <Menubar.Item
                    {...bare}
                    {...(on.icons && { leading: <Hammer /> })}
                    onClick={() => setUsed("Saw to length")}
                  >
                    Saw to length
                  </Menubar.Item>
                  <Menubar.Submenu>
                    <Menubar.SubmenuTrigger {...bare} {...(on.icons && { icon: <SubmenuIcon /> })}>
                      Wood
                    </Menubar.SubmenuTrigger>
                    <Menubar.Content {...bare} {...spring} dir={on.rtl ? "rtl" : "ltr"}>
                      {["Ash", "Larch"].map((wood) => (
                        <Menubar.Item {...bare} key={wood} onClick={() => setUsed(wood)}>
                          {wood}
                        </Menubar.Item>
                      ))}
                    </Menubar.Content>
                  </Menubar.Submenu>
                </Menubar.Content>
              </Menubar.Menu>
              <Menubar.Menu>
                <Menubar.Trigger {...bare}>Finish</Menubar.Trigger>
                <Menubar.Content {...bare} {...spring} dir={on.rtl ? "rtl" : "ltr"}>
                  <Menubar.CheckboxItem {...bare} {...(on.icons && { indicator: <CheckIcon /> })}>
                    Oiled
                  </Menubar.CheckboxItem>
                  <Menubar.CheckboxItem {...bare} {...(on.icons && { indicator: <CheckIcon /> })}>
                    Waxed
                  </Menubar.CheckboxItem>
                </Menubar.Content>
              </Menubar.Menu>
            </Menubar.Root>
            <output>{used ? `${used}, done` : "Nothing made yet"}</output>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <Choice label="Orientation" value={orientation} options={orientations} onChange={setOrientation} />
        <fieldset>
          <legend>Layers and states</legend>
          <Flag label="Surface" on={on.surface} onChange={flip("surface")} />
          <Flag label="Icons" on={on.icons} onChange={flip("icons")} />
          <Flag label="Motion" on={on.motion} onChange={flip("motion")} />
          <Flag label="Loop focus" on={on.loop} onChange={flip("loop")} />
          <Flag label="Modal" on={on.modal} onChange={flip("modal")} />
          <Flag label="Disabled" on={on.disabled} onChange={flip("disabled")} />
          <Flag label="Right to left" on={on.rtl} onChange={flip("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
