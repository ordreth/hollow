import { useState } from "react";
import { Drawer } from "../../../drawer";

const points = [0.45, 1];
const stations = ["Harbour", "Old Mill", "Glassworks", "North Gate", "Orchard", "Foundry", "Lighthouse", "Terminus"];

const toggle = {
  alignSelf: "start",
  marginBlockEnd: "0.75rem",
  padding: "0.25rem 0.75rem",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
};

export default function Stations() {
  const [point, setPoint] = useState<number | string | null>(0.45);
  return (
    <Drawer.Root
      snapPoints={points}
      snapPoint={point}
      onSnapPointChange={setPoint}
      // the next time it opens low again
      onOpenChange={(open) => open && setPoint(0.45)}
    >
      <Drawer.Trigger>Nearby stations</Drawer.Trigger>
      {/* it is moved down by what is not shown yet, so it has to be as tall as it can get */}
      <Drawer.Content style={{ height: "100%" }}>
        <Drawer.Title>Nearby stations</Drawer.Title>
        {/* a keyboard cannot drag: give it a button that does the same */}
        <button type="button" onClick={() => setPoint(point === 1 ? 0.45 : 1)} style={toggle}>
          {point === 1 ? "Show less" : "Show more"}
        </button>
        <Drawer.Body role="region" aria-label="Station list" tabIndex={0}>
          {stations.map((station, index) => (
            <p key={station} style={{ paddingBlock: "0.75rem", borderBlockEnd: "1px solid var(--ui-border)" }}>
              {station}, {index + 2} min
            </p>
          ))}
        </Drawer.Body>
        <Drawer.Close style={{ alignSelf: "start", marginBlockStart: "0.75rem" }}>Done</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>
  );
}
