import { Popover } from "../../../popover";

const ports = Array.from({ length: 30 }, (_, index) => `Mooring ${index + 1}: free`);

export default function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", padding: "1rem" }}>
      <Popover.Root>
        <Popover.Trigger disabled>Harbour closed</Popover.Trigger>
        <Popover.Content aria-label="Harbour">Never seen.</Popover.Content>
      </Popover.Root>

      {/* no Arrow, so a box too tall for the screen scrolls. With nothing in it to focus it takes a tabIndex */}
      <Popover.Root>
        <Popover.Trigger>Every mooring</Popover.Trigger>
        <Popover.Content
          aria-label="Moorings"
          tabIndex={0}
          style={{ maxHeight: "min(14rem, var(--available-height))" }}
        >
          <ul>
            {ports.map((port) => (
              <li key={port}>{port}</li>
            ))}
          </ul>
        </Popover.Content>
      </Popover.Root>

      <Popover.Root>
        <Popover.Trigger>Draft signal</Popover.Trigger>
        <Popover.Content keepMounted>
          <Popover.Title>Draft signal</Popover.Title>
          <Popover.Description>What you type is still here after it closes.</Popover.Description>
          <input
            aria-label="Signal"
            placeholder="All well aboard"
            style={{ width: "100%", padding: "0.4rem 0.6rem", border: "1px solid var(--ui-border)" }}
          />
        </Popover.Content>
      </Popover.Root>
    </div>
  );
}
