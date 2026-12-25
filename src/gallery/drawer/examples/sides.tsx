import { Drawer } from "../../../drawer";

// the edge it sits on is the way it is swiped away
const edges = [
  ["down", "From below"],
  ["up", "From above"],
  ["left", "From the left"],
  ["right", "From the right"],
] as const;

export default function Edges() {
  return (
    <div style={{ display: "grid", gap: "0.5rem", justifyItems: "stretch" }}>
      {edges.map(([direction, name]) => (
        <Drawer.Root key={direction} swipeDirection={direction}>
          <Drawer.Trigger>{name}</Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Title>{name}</Drawer.Title>
            <Drawer.Description>Swipe it {direction} to put it away.</Drawer.Description>
            <Drawer.Close>Put it away</Drawer.Close>
          </Drawer.Content>
        </Drawer.Root>
      ))}
    </div>
  );
}
