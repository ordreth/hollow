import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react";
import { useState } from "react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";
import { Toolbar } from "../../../toolbar";
import "../../../toolbar/toolbar.css";

const styles = [
  { value: "bold", label: "Bold", Sign: Bold },
  { value: "italic", label: "Italic", Sign: Italic },
  { value: "underline", label: "Underline", Sign: Underline },
];
const sides = [
  { value: "left", label: "Align left", Sign: AlignLeft },
  { value: "center", label: "Align centre", Sign: AlignCenter },
  { value: "right", label: "Align right", Sign: AlignRight },
];

export default function Typesetter() {
  const [style, setStyle] = useState<string[]>(["italic"]);
  const [side, setSide] = useState(["center"]);
  return (
    <div className="toolbar-sheet">
      <Toolbar.Root aria-label="Text style">
        <ToggleGroup.Root multiple aria-label="Letters" value={style} onValueChange={setStyle}>
          {styles.map(({ value, label, Sign }) => (
            <ToggleGroup.Item key={value} value={value} aria-label={label}>
              <Sign aria-hidden="true" />
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <Toolbar.Separator />
        {/* one side is always chosen: an empty list is turned down */}
        <ToggleGroup.Root aria-label="Alignment" value={side} onValueChange={(next) => next.length && setSide(next)}>
          {sides.map(({ value, label, Sign }) => (
            <ToggleGroup.Item key={value} value={value} aria-label={label}>
              <Sign aria-hidden="true" />
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <Toolbar.Separator />
        <Toolbar.Link href="#/toggle-group">Style guide</Toolbar.Link>
      </Toolbar.Root>
      <p data-style={style.join(" ")} style={{ textAlign: side[0] as "left" }}>
        The tide goes out, and the sand keeps its lines.
      </p>
    </div>
  );
}
