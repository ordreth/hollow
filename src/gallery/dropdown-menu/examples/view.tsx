import { Layers } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { DropdownMenu } from "../../../dropdown-menu";
import { CheckIcon } from "../../../dropdown-menu/icons";
import { springPopup } from "../../../dropdown-menu/motion";

const seas = {
  Calm: "M0 90 Q 40 84 80 90 T 160 90 T 240 90 T 320 90 V 140 H 0 Z",
  Swell: "M0 90 Q 40 62 80 90 T 160 90 T 240 90 T 320 90 V 140 H 0 Z",
  Storm: "M0 90 Q 40 30 80 90 T 160 90 T 240 90 T 320 90 V 140 H 0 Z",
};
const layers = ["Soundings", "Course", "Lighthouse"] as const;
const drawings = {
  Soundings: ["M36 116h2", "M92 126h2", "M150 112h2", "M210 124h2", "M276 114h2"],
  Course: ["M20 76 C 90 20, 180 100, 292 36"],
  Lighthouse: ["M268 90 L 274 44 H 286 L 292 90", "M272 36 H 288", "M262 30 L 244 22 M298 30 L 316 22"],
};

export default function ChartView() {
  const [shown, setShown] = useState({ Soundings: true, Course: true, Lighthouse: false });
  const [sea, setSea] = useState<keyof typeof seas>("Swell");
  const still = useReducedMotion();
  const spring = still ? { duration: 0 } : { type: "spring" as const, duration: 0.8, bounce: 0.35 };

  return (
    <figure className="chart" data-sea={sea}>
      <svg viewBox="0 0 320 140" role="img" aria-label={`A chart of a ${sea.toLowerCase()} sea`}>
        <motion.path className="water" initial={false} animate={{ d: seas[sea] }} transition={spring} />
        <AnimatePresence initial={false}>
          {layers
            .filter((layer) => shown[layer])
            .map((layer) => (
              <motion.g key={layer} className={layer.toLowerCase()} exit={{ opacity: 0 }}>
                {drawings[layer].map((d) => (
                  <motion.path
                    key={d}
                    d={d}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={spring}
                  />
                ))}
              </motion.g>
            ))}
        </AnimatePresence>
      </svg>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<Layers />}>Chart layers</DropdownMenu.Trigger>
        <DropdownMenu.Content render={springPopup} side="right" align="center">
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel>Draw</DropdownMenu.GroupLabel>
            {layers.map((layer) => (
              <DropdownMenu.CheckboxItem
                key={layer}
                indicator={<CheckIcon />}
                checked={shown[layer]}
                onCheckedChange={(checked) => setShown({ ...shown, [layer]: checked })}
              >
                {layer}
              </DropdownMenu.CheckboxItem>
            ))}
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.RadioGroup value={sea} onValueChange={setSea}>
            <DropdownMenu.GroupLabel>Sea</DropdownMenu.GroupLabel>
            {Object.keys(seas).map((name) => (
              <DropdownMenu.RadioItem key={name} value={name} indicator={<CheckIcon />}>
                {name}
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </figure>
  );
}
