import { Dialog } from "../../../dialog";

const box = {
  boxSizing: "border-box" as const,
  width: "100%",
  marginBlockEnd: "1rem",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
  padding: "0.5rem 0.75rem",
};

export default function Draft() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open the draft</Dialog.Trigger>
      {/* stays in the page while closed, so what was typed is still there */}
      <Dialog.Content keepMounted>
        <Dialog.Title>Draft</Dialog.Title>
        <Dialog.Description>Type something, close it, and open it again.</Dialog.Description>
        <textarea aria-label="Draft text" rows={3} style={box} />
        <Dialog.Close>Close the draft</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}
