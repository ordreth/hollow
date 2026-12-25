import { useState } from "react";
import { PreviewCard } from "../../../preview-card";

export default function Why() {
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState("not yet asked");
  return (
    <PreviewCard.Root
      open={open}
      onOpenChange={(next, { reason }) => {
        setOpen(next);
        setWhy(reason);
      }}
    >
      <p className="card-passage">
        Keep an eye on <PreviewCard.Trigger href="#/toast">the harbour notices</PreviewCard.Trigger>.
        <output className="card-why">
          {open ? "Open" : "Closed"}: {why}
        </output>
      </p>
      <PreviewCard.Content>
        <div className="card-look">
          <strong>Toast</strong>
          <p>Short notices that arrive in a corner, wait, and leave.</p>
        </div>
      </PreviewCard.Content>
    </PreviewCard.Root>
  );
}
