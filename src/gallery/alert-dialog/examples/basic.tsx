import { useState } from "react";
import { AlertDialog } from "../../../alert-dialog";

const actions = { display: "flex", flexWrap: "wrap" as const, justifyContent: "flex-end", gap: "0.5rem" };
const danger = { background: "var(--ui-danger)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function DeleteProject() {
  const [deleted, setDeleted] = useState(false);
  return (
    <>
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Delete this project?</AlertDialog.Title>
          <AlertDialog.Description>Its 12 files go with it. This cannot be undone.</AlertDialog.Description>
          <div style={actions}>
            {/* first, so it gets the focus: an Enter pressed by reflex keeps the project */}
            <AlertDialog.Close>Keep project</AlertDialog.Close>
            <AlertDialog.Close style={danger} onClick={() => setDeleted(true)}>
              Delete for good
            </AlertDialog.Close>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Root>
      <output>{deleted ? "Project deleted" : ""}</output>
    </>
  );
}
