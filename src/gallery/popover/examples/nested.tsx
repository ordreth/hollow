import { useState } from "react";
import { Dialog } from "../../../dialog";
import "../../../dialog/dialog.css";
import { Field } from "../../../field";
import "../../../field/field.css";
import { Popover } from "../../../popover";

export default function Logbook() {
  const [note, setNote] = useState("");
  return (
    <>
      <output>{note ? `In the margin: ${note}` : "Nothing in the margin."}</output>
      <Dialog.Root>
        <Dialog.Trigger>Open the logbook</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Logbook</Dialog.Title>
          <Dialog.Description>Escape closes the note first, and the logbook after it.</Dialog.Description>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
            <Popover.Root>
              <Popover.Trigger>Add a margin note</Popover.Trigger>
              <Popover.Content align="start">
                <Popover.Arrow />
                <Popover.Title>Margin note</Popover.Title>
                <Field.Root>
                  <Field.Label>Note</Field.Label>
                  <Field.Textarea value={note} onChange={(event) => setNote(event.currentTarget.value)} />
                  <Field.Description>Kept as you type.</Field.Description>
                </Field.Root>
              </Popover.Content>
            </Popover.Root>
            <Dialog.Close>Shut it</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
