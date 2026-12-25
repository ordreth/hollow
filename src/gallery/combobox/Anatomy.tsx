import { Combobox as Base } from "@base-ui/react/combobox";
import { motion } from "motion/react";
import { useState } from "react";
import { Combobox } from "../../combobox";
import { CheckIcon, ChevronIcon, CloseIcon } from "../../combobox/icons";
import { springPopup } from "../../combobox/motion";
import { Exploder, type Plane } from "../ui/Exploder";
import { type Shell, shells } from "./shells";

// the geometry every plane shares, so that together they are one combobox
const W = 264;
const FIELD = 42;
const TOP = FIELD + 6;
const ROW = 36;
const ROWS = 4;
const POPUP = ROWS * ROW + 12;
const rowTop = (index: number) => TOP + 6 + index * ROW;

// inside Root, so that a plane sees the same matches as the list
const useMatches = () => Base.useFilteredItems<Shell>().slice(0, ROWS);

type Seen = { value: Shell | null; open: boolean; highlighted: Shell | undefined; typed: string };

function Behaviour({ value, open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>role="combobox" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP - 8 }}>role="listbox"</code>
      {useMatches().map((shell, index) => (
        <code key={shell.value} style={{ top: rowTop(index) + 10 }}>
          role="option" aria-selected="{String(shell.value === value?.value)}"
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
      {useMatches().map((shell, index) => (
        <span key={shell.value} style={{ top: rowTop(index) + 3, height: ROW - 6, left: 8, width: W - 16 }}>
          Item
        </span>
      ))}
    </div>
  );
}

function Surface({ value, highlighted, typed }: Seen) {
  const matches = useMatches();
  return (
    <>
      <div data-part="combobox-input-group" style={{ position: "absolute", top: 0, width: W, height: FIELD }}>
        <div data-part="combobox-input">{typed || "Type a shell"}</div>
      </div>
      <div data-part="combobox-popup" style={{ position: "absolute", top: TOP, width: W, height: POPUP }}>
        {matches.map((shell) => (
          <div
            key={shell.value}
            data-part="combobox-item"
            style={{ height: ROW }}
            {...(shell.value === highlighted?.value && { "data-highlighted": "" })}
            {...(shell.value === value?.value && { "data-selected": "" })}
          >
            {shell.label}
          </div>
        ))}
        {!matches.length && <div data-part="combobox-empty">No shell by that name.</div>}
      </div>
    </>
  );
}

function Icons({ value, typed }: Seen) {
  const selected = useMatches().findIndex((shell) => shell.value === value?.value);
  return (
    <div className="marks">
      <span style={{ top: FIELD / 2 - 8, left: W - 62, opacity: typed ? 1 : 0.25 }}>
        <CloseIcon />
      </span>
      <span style={{ top: FIELD / 2 - 8, left: W - 30 }}>
        <ChevronIcon />
      </span>
      {selected >= 0 && (
        <motion.span initial={false} animate={{ top: rowTop(selected) + 10 }} style={{ left: W - 30 }}>
          <CheckIcon />
        </motion.span>
      )}
    </div>
  );
}

export function Anatomy() {
  const [value, setValue] = useState<Shell | null>(shells[0] ?? null);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState<Shell>();
  const [typed, setTyped] = useState(shells[0]?.label ?? "");
  const seen: Seen = { value, open, highlighted, typed };

  // back to front: each plane is drawn from the state of the combobox beside them
  const planes: Plane[] = [
    { name: "Behaviour", text: "Filtering and roles, from Base UI", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "combobox.css over data attributes", node: <Surface {...seen} /> },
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
    <Combobox.Root
      items={shells}
      value={value}
      onValueChange={(next) => setValue(next)}
      inputValue={typed}
      onInputValueChange={(next) => setTyped(next)}
      onOpenChange={(next) => setOpen(next)}
      onItemHighlighted={(next) => setHighlighted(next)}
    >
      <Exploder planes={planes} width={W} height={TOP + POPUP}>
        <div className="driver">
          <label htmlFor="specimen">Specimen</label>
          <Combobox.InputGroup>
            <Combobox.Input id="specimen" placeholder="Type a shell" />
            <Combobox.Clear aria-label="Clear" icon={<CloseIcon />} />
            <Combobox.Trigger aria-label="Open" icon={<ChevronIcon />} />
          </Combobox.InputGroup>
          <Combobox.Content render={springPopup}>
            <Combobox.Empty>No shell by that name.</Combobox.Empty>
            <Combobox.List>
              {(shell: Shell) => (
                <Combobox.Item key={shell.value} value={shell} indicator={<CheckIcon />}>
                  {shell.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
          <p>Type in it, and every layer follows.</p>
        </div>
      </Exploder>
    </Combobox.Root>
  );
}
