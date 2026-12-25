import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import { motion } from "motion/react";
import { useState } from "react";
import { Autocomplete } from "../../autocomplete";
import { ChevronIcon, CloseIcon } from "../../autocomplete/icons";
import { springPopup } from "../../autocomplete/motion";
import { Exploder, type Plane } from "../ui/Exploder";
import { trees } from "./trees";

// the geometry every plane shares, so that together they are one autocomplete
const W = 264;
const FIELD = 42;
const TOP = FIELD + 6;
const ROW = 36;
const ROWS = 4;
const POPUP = ROWS * ROW + 12;
const rowTop = (index: number) => TOP + 6 + index * ROW;

// inside Root, so that a plane sees the same suggestions as the list
const useSuggestions = () => Base.useFilteredItems<string>().slice(0, ROWS);

type Seen = { typed: string; open: boolean; highlighted: string | undefined };

function Behaviour({ open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>role="combobox" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP - 8 }}>role="listbox"</code>
      {useSuggestions().map((tree, index) => (
        <code key={tree} style={{ top: rowTop(index) + 10 }}>
          role="option"
        </code>
      ))}
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ top: 0, height: FIELD, width: W }}>InputGroup, Input</span>
      <span style={{ top: TOP, height: POPUP, width: W }}>Content, List</span>
      {useSuggestions().map((tree, index) => (
        <span key={tree} style={{ top: rowTop(index) + 3, height: ROW - 6, left: 8, width: W - 16 }}>
          Item
        </span>
      ))}
    </div>
  );
}

function Surface({ typed, highlighted }: Seen) {
  const suggestions = useSuggestions();
  return (
    <>
      <div data-part="autocomplete-input-group" style={{ position: "absolute", top: 0, width: W, height: FIELD }}>
        <div data-part="autocomplete-input">{typed || "Name a tree"}</div>
      </div>
      <div data-part="autocomplete-popup" style={{ position: "absolute", top: TOP, width: W, height: POPUP }}>
        {suggestions.map((tree) => (
          <div
            key={tree}
            data-part="autocomplete-item"
            style={{ height: ROW }}
            {...(tree === highlighted && { "data-highlighted": "" })}
          >
            {tree}
          </div>
        ))}
        {!suggestions.length && <div data-part="autocomplete-empty">A tree of your own.</div>}
      </div>
    </>
  );
}

function Icons({ typed }: Seen) {
  return (
    <div className="marks">
      <span style={{ top: FIELD / 2 - 8, left: W - 62, opacity: typed ? 1 : 0.25 }}>
        <CloseIcon />
      </span>
      <span style={{ top: FIELD / 2 - 8, left: W - 30 }}>
        <ChevronIcon />
      </span>
    </div>
  );
}

export function Anatomy() {
  const [typed, setTyped] = useState("a");
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState<string>();
  const seen: Seen = { typed, open, highlighted };

  // back to front: each plane is drawn from the state of the autocomplete beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Filtering and roles, from Base UI", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "autocomplete.css over data attributes", node: <Surface {...seen} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons {...seen} /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg
          className="curve"
          viewBox={`0 0 ${W} ${TOP + POPUP}`}
          width={W}
          height={TOP + POPUP}
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            key={String(open)}
            d={`M8 ${TOP + POPUP - 20} C 60 ${TOP + 20}, 110 ${TOP - 26}, 150 ${TOP + 24} S 214 ${TOP + 40}, ${W - 8} ${TOP + 30}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Autocomplete.Root
      items={trees}
      value={typed}
      onValueChange={(next) => setTyped(next)}
      onOpenChange={(next) => setOpen(next)}
      onItemHighlighted={(next) => setHighlighted(next)}
    >
      <Exploder planes={planes} width={W} height={TOP + POPUP}>
        <div className="driver">
          <label htmlFor="specimen">Specimen</label>
          <Autocomplete.InputGroup>
            <Autocomplete.Input id="specimen" placeholder="Name a tree" />
            <Autocomplete.Clear aria-label="Clear" icon={<CloseIcon />} />
            <Autocomplete.Trigger aria-label="Open" icon={<ChevronIcon />} />
          </Autocomplete.InputGroup>
          <Autocomplete.Content render={springPopup}>
            <Autocomplete.Empty>A tree of your own.</Autocomplete.Empty>
            <Autocomplete.List>
              {(tree: string) => (
                <Autocomplete.Item key={tree} value={tree}>
                  {tree}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
          <p>Type in it, and every layer follows.</p>
        </div>
      </Exploder>
    </Autocomplete.Root>
  );
}
