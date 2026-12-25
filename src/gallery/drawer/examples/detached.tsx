import { useState } from "react";
import { Drawer } from "../../../drawer";

const details = Drawer.createHandle<string>();
const plants = ["Fern", "Cactus", "Monstera"];

export default function Plants() {
  const [watered, setWatered] = useState("");
  return (
    <div style={{ display: "grid", gap: "0.5rem", justifyItems: "stretch" }}>
      {plants.map((plant) => (
        <Drawer.Trigger key={plant} handle={details} payload={plant}>
          About the {plant}
        </Drawer.Trigger>
      ))}
      <output>{watered}</output>
      {/* one drawer for them all: it is told which plant asked */}
      <Drawer.Root handle={details}>
        {({ payload }) => (
          <Drawer.Content>
            <Drawer.Title>{payload}</Drawer.Title>
            <Drawer.Description>Last watered four days ago.</Drawer.Description>
            <Drawer.Close onClick={() => setWatered(`Watered the ${payload}`)}>Water it</Drawer.Close>
          </Drawer.Content>
        )}
      </Drawer.Root>
    </div>
  );
}
