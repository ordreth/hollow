import { useState } from "react";
import { Drawer } from "../../../drawer";
import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const box = {
  boxSizing: "border-box" as const,
  width: "100%",
  border: "1px solid var(--ui-border)",
  borderRadius: "var(--ui-radius)",
  padding: "0.5rem 0.75rem",
  marginBlock: "0.25rem 0.75rem",
};
const main = { background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };
const sizes = ["Small", "Medium", "Large"];

export default function NewOrder() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [ordered, setOrdered] = useState("");
  return (
    <>
      <Drawer.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          setError("");
        }}
      >
        <Drawer.Trigger>New order</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>New order</Drawer.Title>
          {/* with fields in it: keeps the one typed in above a software keyboard */}
          <Drawer.VirtualKeyboardProvider>
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const name = String(data.get("name")).trim();
                if (!name) return setError("Say who it is for.");
                setOrdered(`Ordered: ${data.get("size")} for ${name}`);
                setOpen(false);
              }}
            >
              <label>
                Name on the cup
                <input name="name" style={box} aria-invalid={Boolean(error)} aria-describedby="order-error" />
              </label>
              <p id="order-error" role="alert" style={{ color: "var(--ui-danger)" }}>
                {error}
              </p>
              <Select.Root name="size" defaultValue="Medium">
                <Select.Label>Size</Select.Label>
                <Select.Trigger icon={<ChevronIcon />}>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  {sizes.map((size) => (
                    <Select.Item key={size} value={size} indicator={<CheckIcon />}>
                      {size}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
              <button type="submit" style={{ ...box, ...main, marginBlockStart: "1.5rem" }}>
                Place order
              </button>
            </form>
          </Drawer.VirtualKeyboardProvider>
          <Drawer.Close>Cancel</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>
      <output>{ordered}</output>
    </>
  );
}
