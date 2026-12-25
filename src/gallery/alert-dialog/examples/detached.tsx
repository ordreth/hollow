import { useState } from "react";
import { AlertDialog } from "../../../alert-dialog";

const signOut = AlertDialog.createHandle<string>();
const devices = ["laptop", "phone", "tablet"];
const actions = { display: "flex", flexWrap: "wrap" as const, justifyContent: "flex-end", gap: "0.5rem" };

export default function Devices() {
  const [out, setOut] = useState("");
  return (
    <div style={{ display: "grid", gap: "0.5rem", justifyItems: "stretch" }}>
      {devices.map((device) => (
        <AlertDialog.Trigger key={device} handle={signOut} payload={device}>
          Sign out the {device}
        </AlertDialog.Trigger>
      ))}
      <output>{out}</output>
      {/* one question for them all: it is told which device asked */}
      <AlertDialog.Root handle={signOut}>
        {({ payload }) => (
          <AlertDialog.Content>
            <AlertDialog.Title>Sign out the {payload}?</AlertDialog.Title>
            <AlertDialog.Description>Work that was not synced from it is lost.</AlertDialog.Description>
            <div style={actions}>
              <AlertDialog.Close>Stay signed in</AlertDialog.Close>
              <AlertDialog.Close onClick={() => setOut(`Signed out the ${payload}`)}>Sign it out</AlertDialog.Close>
            </div>
          </AlertDialog.Content>
        )}
      </AlertDialog.Root>
    </div>
  );
}
