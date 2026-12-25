import { Plus } from "lucide-react";
import { Accordion } from "../../../accordion";
import "../../../accordion/accordion.css";

const marks = [
  { mark: "Blue tape", means: "The way out." },
  { mark: "Red tape", means: "Do not step here: the floor is older than you." },
];

export default function Marks() {
  return (
    <Accordion.Root className="accordion-plus">
      {marks.map(({ mark, means }) => (
        <Accordion.Item key={mark}>
          <Accordion.Header>
            <Accordion.Trigger icon={<Plus aria-hidden="true" size="1em" />}>{mark}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>{means}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
