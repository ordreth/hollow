import { type ComponentType, type KeyboardEvent, useState } from "react";
import type { ComponentDoc } from "../doc";

/** Type on the live component: the keys light up, and so does what each one did. */
export function Keyboard({ keys, Specimen }: { keys: ComponentDoc["keys"]; Specimen: ComponentType }) {
  const [down, setDown] = useState<string | null>(null);
  const press = (event: KeyboardEvent) => setDown(event.key.length === 1 && event.key !== " " ? "a-z" : event.key);
  const active = (match: string[]) => down !== null && match.includes(down);

  return (
    // the popup is portalled, and its events still bubble through here
    <div className="keyboard" onKeyDownCapture={press} onKeyUpCapture={() => setDown(null)}>
      <div className="keyboard-specimen">
        <Specimen />
        <p>Focus it and type.</p>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">Key</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {keys.map(({ caps, match, does }) => (
            <tr key={does} data-active={active(match) || undefined}>
              <td>
                {caps.map((cap) => (
                  <kbd key={cap}>{cap}</kbd>
                ))}
              </td>
              <td>{does}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
