import { useState } from "react";
import { Dialog } from "../../../dialog";

const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginBlockStart: "1rem" };
const box = {
  boxSizing: "border-box" as const,
  width: "100%",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
  padding: "0.5rem 0.75rem",
};
const main = { background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function Note() {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [text, setText] = useState("");
  const [kept, setKept] = useState("");

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next, details) => {
        // closing with unsaved words asks first
        if (!next && text !== kept) {
          details.cancel();
          setAsking(true);
        } else setOpen(next);
      }}
    >
      <Dialog.Trigger>Write a note</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>A note</Dialog.Title>
        <textarea aria-label="Your note" rows={4} style={box} value={text} onChange={(e) => setText(e.target.value)} />
        <div style={actions}>
          <Dialog.Close>Done</Dialog.Close>
          <Dialog.Close
            style={main}
            onClick={(event) => {
              event.preventBaseUIHandler();
              setKept(text);
              setOpen(false);
            }}
          >
            Save note
          </Dialog.Close>
        </div>

        <Dialog.Root open={asking} onOpenChange={(next) => setAsking(next)}>
          <Dialog.Content style={{ width: "min(22rem, 100%)" }}>
            <Dialog.Title>Discard the changes?</Dialog.Title>
            <Dialog.Description>What you wrote since the last save is lost.</Dialog.Description>
            <div style={actions}>
              <Dialog.Close>Keep writing</Dialog.Close>
              <Dialog.Close
                style={main}
                onClick={() => {
                  setText(kept);
                  setOpen(false);
                }}
              >
                Discard
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Root>
      </Dialog.Content>
    </Dialog.Root>
  );
}
