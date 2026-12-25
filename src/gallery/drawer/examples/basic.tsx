import { useState } from "react";
import { Drawer } from "../../../drawer";
import { CloseIcon } from "../../../drawer/icons";

const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };
const main = { background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function Checkout() {
  const [paid, setPaid] = useState(false);
  return (
    <Drawer.Root>
      <Drawer.Trigger>{paid ? "Paid. Again?" : "Check out"}</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Two lanterns, one rope</Drawer.Title>
        <Drawer.Description>Drag it down, press beside it or press Escape to keep shopping.</Drawer.Description>
        <div style={actions}>
          <Drawer.Close>Keep shopping</Drawer.Close>
          <Drawer.Close style={main} onClick={() => setPaid(true)}>
            Pay 34
          </Drawer.Close>
        </div>
        {/* last in the markup; the surface puts it in the corner */}
        <Drawer.Close aria-label="Close the basket" icon={<CloseIcon />} />
      </Drawer.Content>
    </Drawer.Root>
  );
}
