import { ScrollArea } from "../../../scroll-area";

const entries = Array.from({ length: 30 }, (_, index) => ({
  day: index + 1,
  note: ["Fair wind", "Fog until noon", "Took on water", "Sighted land", "Becalmed"][index % 5],
}));

export default function Logbook() {
  return (
    <ScrollArea.Root className="log-box">
      <ScrollArea.Viewport role="region" aria-label="Ship's log">
        <ScrollArea.Content>
          <ol className="log-lines">
            {entries.map(({ day, note }) => (
              <li key={day}>
                <b>Day {day}</b> {note}
              </li>
            ))}
          </ol>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
