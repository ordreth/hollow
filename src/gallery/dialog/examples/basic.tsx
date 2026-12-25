import { useState } from "react";
import { Dialog } from "../../../dialog";
import { CloseIcon } from "../../../dialog/icons";
import { springPopup } from "../../../dialog/motion";

const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };
const main = { background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function Archive() {
  const [archived, setArchived] = useState(false);
  return (
    <Dialog.Root>
      <Dialog.Trigger>{archived ? "Archived. Again?" : "Archive project"}</Dialog.Trigger>
      <Dialog.Content render={springPopup}>
        <Dialog.Title>Archive this project?</Dialog.Title>
        <Dialog.Description>It leaves the list and keeps its history. You can bring it back.</Dialog.Description>
        <div style={actions}>
          <Dialog.Close>Keep it</Dialog.Close>
          <Dialog.Close style={main} onClick={() => setArchived(true)}>
            Archive
          </Dialog.Close>
        </div>
        {/* last, so that the focus starts on a choice; the surface puts it in the corner */}
        <Dialog.Close aria-label="Close" icon={<CloseIcon />} />
      </Dialog.Content>
    </Dialog.Root>
  );
}
