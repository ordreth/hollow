import { Star } from "lucide-react";
import { useState } from "react";
import { NumberField } from "../../../number-field";
import { MinusIcon, PlusIcon } from "../../../number-field/icons";
import "../../../number-field/number-field.css";
import { Toggle } from "../../../toggle";
import "../../../toggle/toggle.css";
import { Toolbar } from "../../../toolbar";
import "../../../toolbar/toolbar.css";

const letters = ["Harbour ledger", "Lamp oil bill", "Letter from the keeper", "Map of the shoals"];

export default function Archive() {
  const [sought, setSought] = useState("");
  const [size, setSize] = useState<number | null>(16);
  const found = letters.filter((letter) => letter.toLowerCase().includes(sought.toLowerCase()));
  return (
    <div className="toolbar-sheet">
      <Toolbar.Root aria-label="Archive tools">
        <Toolbar.Input
          aria-label="Search the archive"
          placeholder="Search"
          value={sought}
          onChange={(event) => setSought(event.target.value)}
        />
        <Toolbar.Separator />
        {/* the input of a field renders the toolbar's, and keeps its own look. Its buttons stay out of the arrows'
            way: the up and down arrows in the input do what they do */}
        <NumberField.Root value={size} onValueChange={setSize} min={12} max={24}>
          <NumberField.Group>
            <NumberField.Decrement aria-label="Smaller type" icon={<MinusIcon />} />
            <NumberField.Input aria-label="Type size" render={<Toolbar.Input />} />
            <NumberField.Increment aria-label="Larger type" icon={<PlusIcon />} />
          </NumberField.Group>
        </NumberField.Root>
        <Toolbar.Separator />
        <Toolbar.Button render={<Toggle aria-label="Keep at hand" />}>
          <Star aria-hidden="true" size="1.1em" />
        </Toolbar.Button>
        <Toolbar.Link href="#/field">Finding aid</Toolbar.Link>
      </Toolbar.Root>
      <ul style={{ fontSize: size ?? 16 }}>
        {found.map((letter) => (
          <li key={letter}>{letter}</li>
        ))}
        {!found.length && <li>Nothing by that name</li>}
      </ul>
    </div>
  );
}
