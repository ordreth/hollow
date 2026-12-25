import { Dialog } from "../../../dialog";

export default function States() {
  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger disabled>Disabled</Dialog.Trigger>
      </Dialog.Root>

      <Dialog.Root>
        <Dialog.Trigger>No title shown</Dialog.Trigger>
        {/* the name a title would have given */}
        <Dialog.Content aria-label="Keyboard shortcut">
          <p style={{ marginBlockEnd: "1rem" }}>Press Ctrl K to search.</p>
          <Dialog.Close>Got it</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>

      <Dialog.Root>
        <Dialog.Trigger>Nothing to press</Dialog.Trigger>
        {/* the popup takes the focus itself; Escape or a press beside it closes */}
        <Dialog.Content>
          <Dialog.Title>Saved</Dialog.Title>
          <Dialog.Description>Press Escape, or beside this box.</Dialog.Description>
        </Dialog.Content>
      </Dialog.Root>

      <Dialog.Root>
        <Dialog.Trigger render={<button type="button" style={{ borderRadius: "999px" }} />}>
          Your own button
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Rendered by you</Dialog.Title>
          <Dialog.Description>render swaps the element and keeps the behaviour.</Dialog.Description>
          <Dialog.Close>Fine</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
