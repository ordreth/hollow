import { Drawer } from "../../../drawer";

const room = {
  position: "relative" as const,
  overflow: "hidden",
  width: "17rem",
  maxWidth: "100%",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
};

export default function Inbox() {
  return (
    <div style={room}>
      {/* the Provider tells the two Indent parts that a drawer is open; usually they hold the whole app */}
      <Drawer.Provider>
        <Drawer.IndentBackground />
        <Drawer.Indent style={{ display: "grid", placeItems: "center", height: "12rem" }}>
          <Drawer.Root>
            <Drawer.Trigger>Open the inbox</Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Title>Inbox</Drawer.Title>
              <Drawer.Description>Look behind: the page it came from stepped back.</Drawer.Description>
              <Drawer.Close>Close the inbox</Drawer.Close>
            </Drawer.Content>
          </Drawer.Root>
        </Drawer.Indent>
      </Drawer.Provider>
    </div>
  );
}
