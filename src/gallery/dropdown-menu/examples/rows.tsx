import { ArrowUpToLine, Ellipsis, Megaphone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { DropdownMenu } from "../../../dropdown-menu";
import { springPopup } from "../../../dropdown-menu/motion";

const fleet = DropdownMenu.createHandle<string>();

export default function Moorings() {
  const [boats, setBoats] = useState(["Low Water", "Grey Heron", "Long Swell"]);
  const [hailed, setHailed] = useState("");
  const still = useReducedMotion();
  return (
    <div className="moorings">
      <ul>
        {boats.map((boat) => (
          <motion.li key={boat} layout={!still} transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}>
            <span>{boat}</span>
            <DropdownMenu.Trigger handle={fleet} payload={boat} aria-label={`Actions for ${boat}`}>
              <Ellipsis aria-hidden="true" />
            </DropdownMenu.Trigger>
          </motion.li>
        ))}
      </ul>
      {/* one menu for every row: it is told which one opened it */}
      <DropdownMenu.Root handle={fleet}>
        {({ payload }) => (
          <DropdownMenu.Content render={springPopup} align="end">
            <DropdownMenu.Item
              leading={<ArrowUpToLine />}
              onClick={() => setBoats([payload as string, ...boats.filter((boat) => boat !== payload)])}
            >
              Move to the front
            </DropdownMenu.Item>
            <DropdownMenu.Item leading={<Megaphone />} onClick={() => setHailed(`Ahoy, ${payload}!`)}>
              Hail
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        )}
      </DropdownMenu.Root>
      <output>{hailed}</output>
    </div>
  );
}
