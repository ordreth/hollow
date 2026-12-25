import { Accordion } from "../../../accordion";
import { ChevronIcon } from "../../../accordion/icons";
import "../../../accordion/accordion.css";

const questions = [
  { ask: "How cold is it down there?", answer: "Eight degrees, summer and winter. Bring a second layer." },
  { ask: "What if my lamp dies?", answer: "You carry two more. Sit still, reach for the spare, then move." },
  { ask: "How long is a first trip?", answer: "Three hours underground, and one more to get out of the mud." },
];

export default function Questions() {
  return (
    <Accordion.Root defaultValue={[questions[0]?.ask]}>
      {questions.map(({ ask, answer }) => (
        <Accordion.Item key={ask} value={ask}>
          <Accordion.Header>
            <Accordion.Trigger icon={<ChevronIcon />}>{ask}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>{answer}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
