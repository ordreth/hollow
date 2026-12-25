import { useState } from "react";
import { Popover } from "../../../popover";

const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };

export default function CastOff() {
  const [sea, setSea] = useState(false);
  return (
    <>
      <output>{sea ? "Out at sea." : "Tied to the pier."}</output>
      <Popover.Root modal>
        <Popover.Trigger>{sea ? "Head home" : "Cast off"}</Popover.Trigger>
        <Popover.Content backdrop={{}}>
          <Popover.Arrow />
          <Popover.Title>{sea ? "Back to the pier?" : "Leave the pier?"}</Popover.Title>
          <Popover.Description>Check that everyone is aboard first.</Popover.Description>
          {/* a modal popover holds the focus only with a Close inside */}
          <div style={actions}>
            <Popover.Close>Not yet</Popover.Close>
            <Popover.Close onClick={() => setSea(!sea)}>All aboard</Popover.Close>
          </div>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}
