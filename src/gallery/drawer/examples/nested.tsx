import { Drawer } from "../../../drawer";

const actions = { display: "flex", gap: "0.5rem", marginBlockStart: "1rem" };

export default function Trip() {
  return (
    <Drawer.Root>
      <Drawer.Trigger>Your trip</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Your trip</Drawer.Title>
        <Drawer.Description>Saturday, the 9:40 boat. No seat chosen yet.</Drawer.Description>
        <div style={actions}>
          <Drawer.Close>Close the trip</Drawer.Close>
          <Drawer.Root>
            <Drawer.Trigger>Choose a seat</Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Title>Seats</Drawer.Title>
              <Drawer.Description>The drawer behind steps back and waits.</Drawer.Description>
              <p style={{ paddingBlockEnd: "2rem" }}>Window, aisle or out on the deck.</p>
              <Drawer.Close>Keep this seat</Drawer.Close>
            </Drawer.Content>
          </Drawer.Root>
        </div>
      </Drawer.Content>
    </Drawer.Root>
  );
}
