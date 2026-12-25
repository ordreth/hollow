import { useState } from "react";
import { Button } from "../../../button";

const field = {
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
  background: "var(--ui-surface)",
  padding: "0.375rem 0.75rem",
};

export default function Subscribe() {
  const [sent, setSent] = useState("");
  return (
    <div className="button-demo">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(`Subscribed ${new FormData(event.currentTarget).get("email")}`);
        }}
        onReset={() => setSent("")}
      >
        <input name="email" type="email" required aria-label="Your email" placeholder="you@example.com" style={field} />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {/* a Button is type="button" until you say otherwise */}
          <Button type="submit" data-variant="primary">
            Subscribe
          </Button>
          <Button type="reset" data-variant="quiet">
            Clear the form
          </Button>
        </div>
      </form>
      <output>{sent}</output>
    </div>
  );
}
