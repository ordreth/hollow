import { motion } from "motion/react";
import { useState } from "react";
import { Select } from "../../select";
import { CheckIcon, ChevronIcon } from "../../select/icons";
import { springPopup } from "../../select/motion";
import { Exploder, type Plane } from "../ui/Exploder";
import { shells } from "./shells";

// the geometry every plane shares, so that together they are one select
const W = 264;
const TRIGGER = 42;
const TOP = TRIGGER + 6;
const ROW = 36;
const POPUP = shells.length * ROW + 12;
const rowTop = (index: number) => TOP + 6 + index * ROW;

export function Anatomy() {
  const [value, setValue] = useState("nautilus");
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState<string>();
  const label = shells.find((shell) => shell.value === value)?.label;
  const selected = shells.findIndex((shell) => shell.value === value);

  // back to front: each plane is drawn from the state of the select beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Roles and states, from Base UI",
      hollow: true,
      node: (
        <div className="aria">
          <code style={{ top: 12 }}>role="combobox" aria-expanded="{String(open)}"</code>
          <code style={{ top: TOP - 8 }}>role="listbox"</code>
          {shells.map((shell, index) => (
            <code key={shell.value} style={{ top: rowTop(index) + 10 }}>
              role="option" aria-selected="{String(shell.value === value)}"
            </code>
          ))}
        </div>
      ),
    },
    {
      name: "Core",
      text: "Named parts, no looks",
      hollow: true,
      node: (
        <div className="bones">
          <span style={{ top: 0, height: TRIGGER, width: W }}>Trigger</span>
          <span style={{ top: TOP, height: POPUP, width: W }}>Content</span>
          {shells.map((shell, index) => (
            <span key={shell.value} style={{ top: rowTop(index) + 3, height: ROW - 6, left: 8, width: W - 16 }}>
              Item
            </span>
          ))}
        </div>
      ),
    },
    {
      name: "Surface",
      text: "select.css over data attributes",
      node: (
        <>
          <div data-part="select-trigger" style={{ position: "absolute", top: 0, width: W, height: TRIGGER }}>
            {label}
          </div>
          <div data-part="select-popup" style={{ position: "absolute", top: TOP, width: W, height: POPUP }}>
            {shells.map((shell) => (
              <div
                key={shell.value}
                data-part="select-item"
                style={{ height: ROW }}
                {...(shell.value === highlighted && { "data-highlighted": "" })}
                {...(shell.value === value && { "data-selected": "" })}
              >
                {shell.label}
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      name: "Icons",
      text: "Any element, in a slot",
      node: (
        <div className="marks">
          <span style={{ top: TRIGGER / 2 - 8, left: W - 30 }}>
            <ChevronIcon />
          </span>
          <motion.span initial={false} animate={{ top: rowTop(selected) + 10 }} style={{ left: W - 30 }}>
            <CheckIcon />
          </motion.span>
        </div>
      ),
    },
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
    <Exploder planes={planes} width={W} height={TOP + POPUP}>
      <div className="driver">
        <Select.Root
          items={shells}
          value={value}
          onValueChange={(next) => next && setValue(next)}
          onOpenChange={setOpen}
          onItemHighlighted={(next) => setHighlighted(next)}
        >
          <div>
            <Select.Label>Specimen</Select.Label>
            <Select.Trigger icon={<ChevronIcon />}>
              <Select.Value />
            </Select.Trigger>
          </div>
          <Select.Content render={springPopup}>
            {shells.map((shell) => (
              <Select.Item key={shell.value} value={shell.value} indicator={<CheckIcon />}>
                {shell.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
        <p>Use it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
