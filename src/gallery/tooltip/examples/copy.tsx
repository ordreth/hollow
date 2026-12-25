import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Tooltip } from "../../../tooltip";

const line = 'import { Tooltip } from "@ordreth/hollow/tooltip";';

export default function CopyLine() {
  const [open, setOpen] = useState(false);
  const [said, setSaid] = useState("");
  const copy = () =>
    navigator.clipboard.writeText(line).then(
      () => setSaid("Copied"),
      () => setSaid("Could not copy"),
    );

  return (
    <div className="copied">
      <Tooltip.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setSaid("");
        }}
      >
        {/* closeOnClick={false}: the press is what the tooltip is about to answer */}
        <Tooltip.Trigger aria-label="Copy the import" closeOnClick={false} onClick={copy}>
          {said === "Copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Arrow />
          {said || "Copy the import"}
        </Tooltip.Content>
      </Tooltip.Root>
      {/* a tooltip is not announced, so what happened is also said here */}
      <output>{said}</output>
    </div>
  );
}
