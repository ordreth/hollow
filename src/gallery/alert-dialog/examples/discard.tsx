import { useState } from "react";
import { AlertDialog } from "../../../alert-dialog";
import { Dialog } from "../../../dialog";

const actions = { display: "flex", flexWrap: "wrap" as const, justifyContent: "flex-end", gap: "0.5rem" };
const box = {
  boxSizing: "border-box" as const,
  width: "100%",
  marginBlockEnd: "1rem",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
  padding: "0.5rem 0.75rem",
};
const danger = { background: "var(--ui-danger)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function EditName() {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [saved, setSaved] = useState("Cave dweller");
  const [name, setName] = useState(saved);

  return (
    <>
      <Dialog.Root
        open={open}
        onOpenChange={(next, details) => {
          // closing with a change asks first
          if (!next && name !== saved) {
            details.cancel();
            setAsking(true);
          } else setOpen(next);
        }}
      >
        <Dialog.Trigger>Edit name</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Edit your name</Dialog.Title>
          <input aria-label="Display name" style={box} value={name} onChange={(e) => setName(e.target.value)} />
          <div style={actions}>
            <Dialog.Close>Close the editor</Dialog.Close>
            <Dialog.Close
              onClick={(event) => {
                event.preventBaseUIHandler();
                setSaved(name);
                setOpen(false);
              }}
            >
              Save name
            </Dialog.Close>
          </div>

          <AlertDialog.Root open={asking} onOpenChange={(next) => setAsking(next)}>
            <AlertDialog.Content>
              <AlertDialog.Title>Throw away your changes?</AlertDialog.Title>
              <AlertDialog.Description>The name goes back to what it was.</AlertDialog.Description>
              <div style={actions}>
                <AlertDialog.Close>Keep editing</AlertDialog.Close>
                <AlertDialog.Close
                  style={danger}
                  onClick={() => {
                    setName(saved);
                    setOpen(false);
                  }}
                >
                  Throw away
                </AlertDialog.Close>
              </div>
            </AlertDialog.Content>
          </AlertDialog.Root>
        </Dialog.Content>
      </Dialog.Root>
      <output>Signed as {saved}</output>
    </>
  );
}
