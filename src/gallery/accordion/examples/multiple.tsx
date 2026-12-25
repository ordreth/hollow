import { Accordion } from "../../../accordion";
import "../../../accordion/accordion.css";

const bags = [
  { bag: "Rope bag", things: ["Sixty metres of rope", "Two slings", "Rope protector"] },
  { bag: "Light bag", things: ["Helmet lamp", "Two spares", "Cells, charged"] },
  { bag: "Food bag", things: ["Water", "Something salty", "Something sweet"] },
];

export default function Bags() {
  return (
    <Accordion.Root multiple>
      {bags.map(({ bag, things }) => (
        <Accordion.Item key={bag}>
          <Accordion.Header>
            <Accordion.Trigger>
              {bag}
              <small>{things.length} things</small>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            <ul>
              {things.map((thing) => (
                <li key={thing}>{thing}</li>
              ))}
            </ul>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
