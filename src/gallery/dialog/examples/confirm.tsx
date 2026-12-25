import { useRef } from "react";
import { Dialog } from "../../../dialog";

const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };
const danger = { background: "var(--ui-danger)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function DeleteAccount() {
  const safe = useRef<HTMLButtonElement>(null);
  return (
    // a press beside the popup is not an answer
    <Dialog.Root disablePointerDismissal>
      <Dialog.Trigger>Delete account</Dialog.Trigger>
      <Dialog.Content initialFocus={safe}>
        <Dialog.Title>Delete your account?</Dialog.Title>
        <Dialog.Description>Everything in it goes with it. This cannot be undone.</Dialog.Description>
        <div style={actions}>
          <Dialog.Close style={danger}>Delete for good</Dialog.Close>
          <Dialog.Close ref={safe}>Keep my account</Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
