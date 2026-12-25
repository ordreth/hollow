import { useState } from "react";
import { ScrollArea } from "../../../scroll-area";

export default function Manifest() {
  const [crates, setCrates] = useState(2);
  return (
    <div className="log-grows">
      <div>
        <button type="button" onClick={() => setCrates(crates + 1)}>
          Load a crate
        </button>
        <button type="button" onClick={() => setCrates(2)}>
          Unload
        </button>
      </div>
      {/* only a max-height: it grows with what is in it, and scrolls from there on */}
      <ScrollArea.Root className="log-hold">
        <ScrollArea.Viewport role="region" aria-label="Cargo manifest">
          <ScrollArea.Content>
            <ul className="log-lines">
              {Array.from({ length: crates }, (_, index) => `Crate ${index + 1}`).map((crate) => (
                <li key={crate}>{crate}</li>
              ))}
            </ul>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  );
}
