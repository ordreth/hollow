import { Meter } from "../../../meter";

// a colour alone says nothing to many people: the word is written and read as well
function Level({ name, value }: { name: string; value: number }) {
  const low = value < 20;
  const words = (text: string) => (low ? `${text}, low` : text);
  return (
    <Meter.Root style={{ width: "14rem" }} value={value} getAriaValueText={words}>
      <Meter.Label>{name}</Meter.Label>
      <Meter.Value>{words}</Meter.Value>
      <Meter.Track>
        <Meter.Indicator style={low ? { background: "var(--ui-danger)" } : undefined} />
      </Meter.Track>
    </Meter.Root>
  );
}

export default function Levels() {
  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <Level name="Water tank" value={76} />
      <Level name="Phone battery" value={12} />
    </div>
  );
}
