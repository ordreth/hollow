import { Drawer } from "../../../drawer";

export default function States() {
  return (
    <>
      <Drawer.Root>
        <Drawer.Trigger disabled>Disabled</Drawer.Trigger>
      </Drawer.Root>

      <Drawer.Root>
        <Drawer.Trigger>No title shown</Drawer.Trigger>
        {/* the name a title would have given */}
        <Drawer.Content aria-label="Keyboard shortcut">
          <p style={{ marginBlockEnd: "1rem" }}>Press Ctrl K to search.</p>
          <Drawer.Close>Got it</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>

      <Drawer.Root>
        <Drawer.Trigger>Nothing to press</Drawer.Trigger>
        {/* Escape, a swipe or a press beside it closes */}
        <Drawer.Content>
          <Drawer.Title>Saved</Drawer.Title>
          <Drawer.Description>Press Escape, or beside this drawer.</Drawer.Description>
        </Drawer.Content>
      </Drawer.Root>

      <Drawer.Root>
        <Drawer.Trigger>Keeps what you type</Drawer.Trigger>
        {/* stays in the page, hidden, with what was typed in it */}
        <Drawer.Content keepMounted>
          <Drawer.Title>Draft</Drawer.Title>
          <textarea aria-label="Draft text" rows={3} style={{ display: "block", width: "100%" }} />
          <Drawer.Close>Close the draft</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>

      <Drawer.Root>
        <Drawer.Trigger render={<button type="button" style={{ borderRadius: "999px" }} />}>
          Your own button
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Rendered by you</Drawer.Title>
          <Drawer.Description>render swaps the element and keeps the behaviour.</Drawer.Description>
          <Drawer.Close>Fine</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>
    </>
  );
}
