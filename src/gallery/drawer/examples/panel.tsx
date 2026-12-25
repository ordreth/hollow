import { Drawer } from "../../../drawer";

export default function Notes() {
  return (
    <Drawer.Root swipeDirection="right" modal={false} disablePointerDismissal>
      <Drawer.Trigger>Show the notes</Drawer.Trigger>
      <Drawer.Content backdrop={null} style={{ width: "min(16rem, calc(100% - 3rem))" }}>
        <Drawer.Title>Field notes</Drawer.Title>
        <Drawer.Description>The page stays usable while this is open.</Drawer.Description>
        <Drawer.Close>Close the notes</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>
  );
}
