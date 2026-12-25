import { Accordion } from "../../../accordion";
import "../../../accordion/accordion.css";

const lamps = [
  { name: "Lamps of the old days", text: "Water dripped on carbide, and the gas burned at a nozzle on the helmet." },
  { name: "Lamps of today", text: "A few diodes and one cell give more light for longer, and nothing to sweep out." },
];

export default function Lamps() {
  return (
    <Accordion.Root hiddenUntilFound>
      {lamps.map(({ name, text }) => (
        <Accordion.Item key={name}>
          <Accordion.Header>
            <Accordion.Trigger>{name}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>{text}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
