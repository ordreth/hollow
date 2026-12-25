import { Redo2, Undo2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../button";
import "../../../button/button.css";
import { DropdownMenu } from "../../../dropdown-menu";
import "../../../dropdown-menu/dropdown-menu.css";
import { ChevronIcon } from "../../../dropdown-menu/icons";
import { Popover } from "../../../popover";
import "../../../popover/popover.css";
import { Toolbar } from "../../../toolbar";
import "../../../toolbar/toolbar.css";
import { Tooltip } from "../../../tooltip";
import "../../../tooltip/tooltip.css";

const pieces = ["Photograph", "Headline", "Ruled line"];

export default function Poster() {
  const [placed, setPlaced] = useState(["Headline"]);
  const [undone, setUndone] = useState<string[]>([]);
  const last = placed.at(-1);
  return (
    <div className="toolbar-sheet">
      <Toolbar.Root aria-label="Poster tools">
        {/* a trigger: the toolbar's button renders it */}
        <DropdownMenu.Root>
          <Toolbar.Button render={<DropdownMenu.Trigger icon={<ChevronIcon />} />}>Insert</Toolbar.Button>
          <DropdownMenu.Content>
            {pieces.map((piece) => (
              <DropdownMenu.Item
                key={piece}
                onClick={() => {
                  setPlaced([...placed, piece]);
                  setUndone([]);
                }}
              >
                {piece}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Root>
        <Popover.Root>
          <Toolbar.Button render={<Popover.Trigger />}>Margins</Toolbar.Button>
          <Popover.Content>
            <Popover.Title>Margins</Popover.Title>
            <Popover.Description>A thumb's width on every side. The printer asks for it.</Popover.Description>
          </Popover.Content>
        </Popover.Root>
        <Toolbar.Separator />
        {/* a tooltip goes the other way round: its trigger renders the toolbar's button */}
        <Tooltip.Provider>
          <Toolbar.Group aria-label="History">
            <Tooltip.Root>
              <Tooltip.Trigger
                render={
                  <Toolbar.Button
                    disabled={!last}
                    onClick={() => {
                      if (!last) return;
                      setPlaced(placed.slice(0, -1));
                      setUndone([...undone, last]);
                    }}
                  />
                }
                aria-label="Undo"
              >
                <Undo2 aria-hidden="true" size="1.1em" />
              </Tooltip.Trigger>
              <Tooltip.Content>Undo</Tooltip.Content>
            </Tooltip.Root>
            <Tooltip.Root>
              <Tooltip.Trigger
                render={
                  <Toolbar.Button
                    disabled={!undone.length}
                    onClick={() => {
                      const back = undone.at(-1);
                      if (!back) return;
                      setPlaced([...placed, back]);
                      setUndone(undone.slice(0, -1));
                    }}
                  />
                }
                aria-label="Redo"
              >
                <Redo2 aria-hidden="true" size="1.1em" />
              </Tooltip.Trigger>
              <Tooltip.Content>Redo</Tooltip.Content>
            </Tooltip.Root>
          </Toolbar.Group>
        </Tooltip.Provider>
        <Toolbar.Separator />
        {/* a Button of ours keeps its own look in the bar */}
        <Toolbar.Button render={<Button data-variant="primary" />} onClick={() => setPlaced([])}>
          Print the poster
        </Toolbar.Button>
      </Toolbar.Root>
      <output>{placed.length ? placed.join(" · ") : "A clean sheet"}</output>
    </div>
  );
}
