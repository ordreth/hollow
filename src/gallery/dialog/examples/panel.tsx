import { Dialog } from "../../../dialog";
import { CloseIcon } from "../../../dialog/icons";

export default function Tip() {
  return (
    // not modal: the page stays in reach, and a press on it leaves the panel open
    <Dialog.Root modal={false} disablePointerDismissal>
      <Dialog.Trigger>Show the tip</Dialog.Trigger>
      <Dialog.Content
        backdrop={null}
        viewport={{ style: { justifyContent: "flex-end", alignItems: "flex-end" } }}
        style={{ width: "min(20rem, 100%)", margin: 0 }}
      >
        <Dialog.Title>A tip</Dialog.Title>
        <Dialog.Description>Press Ctrl K anywhere on this site to search it.</Dialog.Description>
        <Dialog.Close aria-label="Close the tip" icon={<CloseIcon />} />
      </Dialog.Content>
    </Dialog.Root>
  );
}
