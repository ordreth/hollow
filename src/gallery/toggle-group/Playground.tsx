import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { ToggleGroup } from "../../toggle-group";
import { Code } from "../ui/Code";
import { Choice, Toggle as Flag } from "../ui/Controls";

const orientations = ["horizontal", "vertical"] as const;
const styles = [
  { name: "bold", label: "Bold", Sign: Bold },
  { name: "italic", label: "Italic", Sign: Italic },
  { name: "underline", label: "Underline", Sign: Underline },
  { name: "strike", label: "Strikethrough", Sign: Strikethrough },
];

export function Playground() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal");
  const [on, setOn] = useState({ surface: true, multiple: true, loop: true, disabled: false, rtl: false });
  const [value, setValue] = useState(["bold"]);
  const flip = (key: keyof typeof on) => (next: boolean) => {
    setOn({ ...on, [key]: next });
    // one at a time keeps the first of what was pressed
    if (key === "multiple" && !next) setValue(value.slice(0, 1));
  };

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const flags = [
    on.multiple && "multiple",
    orientation === "vertical" && 'orientation="vertical"',
    !on.loop && "loopFocus={false}",
    on.disabled && "disabled",
  ].filter(Boolean);
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { ToggleGroup } from "@ordreth/hollow/toggle-group";',
    on.surface && 'import "@ordreth/hollow/toggle-group/toggle-group.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    `<ToggleGroup.Root aria-label="Word style" value={value} onValueChange={setValue}${flags.map((flag) => ` ${flag}`).join("")}>`,
    '  <ToggleGroup.Item value="bold" aria-label="Bold">',
    '    <Bold aria-hidden="true" />',
    "  </ToggleGroup.Item>",
    "  {/* and the others */}",
    "</ToggleGroup.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage toggle-group-stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="toggle-group-scene" dir={on.rtl ? "rtl" : "ltr"}>
            {/* the word takes on what is pressed */}
            <p className="toggle-group-word" data-style={value.join(" ")} aria-hidden="true">
              Deeper
            </p>
            <ToggleGroup.Root
              {...bare}
              aria-label="Word style"
              value={value}
              onValueChange={setValue}
              multiple={on.multiple}
              orientation={orientation}
              loopFocus={on.loop}
              disabled={on.disabled}
            >
              {styles.map(({ name, label, Sign }) => (
                <ToggleGroup.Item {...bare} key={name} value={name} aria-label={label}>
                  <Sign aria-hidden="true" />
                </ToggleGroup.Item>
              ))}
            </ToggleGroup.Root>
            <output>Pressed: {value.join(", ") || "none"}</output>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <Choice label="Orientation" value={orientation} options={orientations} onChange={setOrientation} />
        <fieldset>
          <legend>Layers and states</legend>
          <Flag label="Surface" on={on.surface} onChange={flip("surface")} />
          <Flag label="Multiple" on={on.multiple} onChange={flip("multiple")} />
          <Flag label="Loop focus" on={on.loop} onChange={flip("loop")} />
          <Flag label="Disabled" on={on.disabled} onChange={flip("disabled")} />
          <Flag label="Right to left" on={on.rtl} onChange={flip("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
