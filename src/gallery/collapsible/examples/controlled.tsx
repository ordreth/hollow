import { useState } from "react";
import { Collapsible } from "../../../collapsible";
import "../../../collapsible/collapsible.css";

export default function Briefing() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible.Root className="collapsible-log" open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger>Safety briefing</Collapsible.Trigger>
      <Collapsible.Content>
        <p>Stay in sight of the one behind you.</p>
        <button type="button" className="collapsible-done" onClick={() => setOpen(false)}>
          Understood
        </button>
      </Collapsible.Content>
      <output>{open ? "Being read." : "Folded away."}</output>
    </Collapsible.Root>
  );
}
