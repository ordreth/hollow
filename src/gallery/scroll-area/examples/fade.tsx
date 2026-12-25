import { ScrollArea } from "../../../scroll-area";

const stars = [
  "Vega",
  "Deneb",
  "Altair",
  "Arcturus",
  "Spica",
  "Antares",
  "Regulus",
  "Capella",
  "Procyon",
  "Sirius",
  "Rigel",
  "Aldebaran",
  "Pollux",
  "Polaris",
];

export default function Fading() {
  return (
    <ScrollArea.Root className="log-box">
      {/* the stylesheet of the demo fades each edge by how far there is still to go past it */}
      <ScrollArea.Viewport className="log-fade" role="region" aria-label="Stars to steer by">
        <ScrollArea.Content>
          <ul className="log-lines">
            {stars.map((star) => (
              <li key={star}>{star}</li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
