import { Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../button";
import { SpinnerIcon } from "../../../button/icons";

export default function Saving() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const saving = status === "saving";
  return (
    <>
      {/* disabled, so it cannot be pressed twice; focusable, so the keyboard stays where it was */}
      <Button
        data-variant="primary"
        disabled={saving}
        focusableWhenDisabled
        aria-busy={saving}
        leading={saving ? <SpinnerIcon /> : <Save size="1em" />}
        onClick={() => {
          setStatus("saving");
          setTimeout(() => setStatus("saved"), 2000);
        }}
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      {/* says out loud what the spinner shows */}
      <output>{{ idle: "", saving: "Saving your changes", saved: "All changes saved" }[status]}</output>
    </>
  );
}
