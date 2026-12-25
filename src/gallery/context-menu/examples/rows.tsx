import { ArrowUpToLine, ExternalLink, Trash2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ContextMenu } from "../../../context-menu";
import { springPopup } from "../../../context-menu/motion";

export default function SeedDrawer() {
  const [seeds, setSeeds] = useState(["Borage", "Chard", "Dill"]);
  const still = useReducedMotion();
  return (
    <div className="drawer-of-seeds">
      <ul>
        {seeds.map((seed) => (
          <motion.li key={seed} layout={!still} transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}>
            {/* each row has its own menu, so it knows which it is */}
            <ContextMenu.Root>
              <ContextMenu.Trigger className="packet">{seed}</ContextMenu.Trigger>
              <ContextMenu.Content aria-label={`${seed} actions`} render={springPopup}>
                <ContextMenu.Item
                  leading={<ArrowUpToLine />}
                  onClick={() => setSeeds([seed, ...seeds.filter((other) => other !== seed)])}
                >
                  Sow first
                </ContextMenu.Item>
                <ContextMenu.LinkItem href={`https://en.wikipedia.org/wiki/${seed}`} leading={<ExternalLink />}>
                  Read about it
                </ContextMenu.LinkItem>
                <ContextMenu.Separator />
                <ContextMenu.Item
                  className="danger"
                  leading={<Trash2 />}
                  disabled={seeds.length === 1}
                  onClick={() => setSeeds(seeds.filter((other) => other !== seed))}
                >
                  Throw out
                </ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Root>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
