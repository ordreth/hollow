import { useState } from "react";
import { Drawer } from "../../../drawer";

// all of it inside a box of the page. `contain` makes the box the screen of whatever is fixed in it
const frame = {
  contain: "paint",
  position: "relative" as const,
  display: "grid",
  placeItems: "center",
  width: "17rem",
  maxWidth: "100%",
  height: "14rem",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
};
const strip = {
  position: "absolute" as const,
  width: "2.5rem",
  borderInlineEnd: "2px dashed var(--ui-accent)",
};

export default function Shelf() {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setBox} style={frame}>
      <Drawer.Root swipeDirection="left" modal={false}>
        <Drawer.SwipeArea style={strip} />
        <Drawer.Trigger>Open the shelf</Drawer.Trigger>
        <Drawer.Content container={box} backdrop={null} style={{ width: "75%" }}>
          <Drawer.Title>Shelf</Drawer.Title>
          <Drawer.Description>Swipe it back to the left.</Drawer.Description>
          <Drawer.Close>Close the shelf</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>
    </div>
  );
}
