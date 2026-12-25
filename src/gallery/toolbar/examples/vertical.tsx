import { Brush, Eraser, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { ToggleGroup } from "../../../toggle-group";
import "../../../toggle-group/toggle-group.css";
import { Toolbar } from "../../../toolbar";
import "../../../toolbar/toolbar.css";

const tools = [
  { value: "pencil", label: "Pencil", Sign: Pencil },
  { value: "brush", label: "Brush", Sign: Brush },
  { value: "eraser", label: "Eraser", Sign: Eraser },
];

export default function Easel() {
  const [tool, setTool] = useState(["pencil"]);
  const [sheet, setSheet] = useState(1);
  return (
    <div className="toolbar-easel">
      <Toolbar.Root orientation="vertical" aria-label="Drawing tools">
        <ToggleGroup.Root
          orientation="vertical"
          aria-label="Tool"
          value={tool}
          onValueChange={(next) => next.length && setTool(next)}
        >
          {tools.map(({ value, label, Sign }) => (
            <ToggleGroup.Item key={value} value={value} aria-label={label}>
              <Sign aria-hidden="true" />
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <Toolbar.Separator />
        <Toolbar.Button aria-label="Fresh sheet" onClick={() => setSheet(sheet + 1)}>
          <Trash2 aria-hidden="true" size="1.1em" />
        </Toolbar.Button>
      </Toolbar.Root>
      <output>
        Sheet {sheet}, with the {tool[0]}
      </output>
    </div>
  );
}
