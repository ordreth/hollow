import { useState } from "react";
import { AlertDialog } from "../../../alert-dialog";

const actions = { display: "flex", flexWrap: "wrap" as const, justifyContent: "flex-end", gap: "0.5rem" };
const main = { background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function Publish() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");

  // stands for a request to a server
  const publish = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setOpen(false);
      setDone("Version 2.0 is out");
    }, 1500);
  };

  return (
    <>
      <AlertDialog.Root
        open={open}
        onOpenChange={(next, details) => {
          // no way out halfway
          if (busy) details.cancel();
          else setOpen(next);
        }}
      >
        <AlertDialog.Trigger>Publish release</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Publish version 2.0?</AlertDialog.Title>
          <AlertDialog.Description>Everyone who installs from now on gets it.</AlertDialog.Description>
          <div style={actions}>
            {/* not `disabled`, which would drop the focus of whoever pressed it */}
            <AlertDialog.Close aria-disabled={busy} style={busy ? { opacity: 0.5 } : {}}>
              Not yet
            </AlertDialog.Close>
            <AlertDialog.Close
              aria-disabled={busy}
              style={main}
              onClick={(event) => {
                // stays open until the work is done
                event.preventBaseUIHandler();
                if (!busy) publish();
              }}
            >
              {busy ? "Publishing…" : "Publish now"}
            </AlertDialog.Close>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Root>
      <output>{done}</output>
    </>
  );
}
