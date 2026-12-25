import { ScrollArea } from "../../../scroll-area";

const flags = ["Alfa", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliett"];

export default function Signals() {
  return (
    <ScrollArea.Root className="log-row">
      {/* the links take the focus and pull themselves into view */}
      <ScrollArea.Viewport role="region" aria-label="Signal flags">
        <ScrollArea.Content>
          <ul className="log-flags">
            {flags.map((flag) => (
              <li key={flag}>
                <a href="#/scroll-area">{flag}</a>
              </li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
