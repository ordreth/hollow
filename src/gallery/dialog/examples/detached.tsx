import { useState } from "react";
import { Dialog } from "../../../dialog";

const share = Dialog.createHandle<string>();
const files = ["logo.svg", "budget.xlsx", "talk.pdf"];
const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };

export default function Files() {
  const [shared, setShared] = useState("");
  return (
    <div style={{ display: "grid", gap: "0.5rem", justifyItems: "stretch" }}>
      {files.map((file) => (
        <Dialog.Trigger key={file} handle={share} payload={file}>
          Share {file}
        </Dialog.Trigger>
      ))}
      <output>{shared}</output>
      {/* one dialog for them all: it is told which file asked */}
      <Dialog.Root handle={share}>
        {({ payload }) => (
          <Dialog.Content>
            <Dialog.Title>Share {payload}?</Dialog.Title>
            <Dialog.Description>Anyone on the team will be able to open it.</Dialog.Description>
            <div style={actions}>
              <Dialog.Close>Not now</Dialog.Close>
              <Dialog.Close onClick={() => setShared(`Shared ${payload}`)}>Share it</Dialog.Close>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Root>
    </div>
  );
}
