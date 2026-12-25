import { Accordion } from "@ordreth/hollow/accordion";
import { ChevronIcon } from "@ordreth/hollow/accordion/icons";
import { type ReactNode, useState } from "react";

function Row({ name, children, disabled = false }: { name: string; children: ReactNode; disabled?: boolean }) {
  return (
    <Accordion.Item value={name} disabled={disabled}>
      <Accordion.Header>
        <Accordion.Trigger>{name}</Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>{children}</Accordion.Content>
    </Accordion.Item>
  );
}

// content that grows while it is open
function Lines() {
  const [lines, setLines] = useState(1);
  return (
    <>
      {Array.from({ length: lines }, (_, index) => `Accordion line ${index}`).map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" onClick={() => setLines(lines + 5)}>
        Accordion more lines
      </button>
    </>
  );
}

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Accordion add many
      </button>
      {many && (
        <Accordion.Root multiple>
          {Array.from({ length: 500 }, (_, index) => `Accordion row ${index}`).map((name) => (
            <Row key={name} name={name}>
              Inside {name}
            </Row>
          ))}
        </Accordion.Root>
      )}
    </>
  );
}

export default function AccordionPart() {
  return (
    <>
      <Accordion.Root>
        <Accordion.Item value="first">
          <Accordion.Header>
            <Accordion.Trigger icon={<ChevronIcon />}>Accordion first</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            <Lines />
          </Accordion.Content>
        </Accordion.Item>
        <Row name="Accordion nest">
          <Accordion.Root>
            <Row name="Accordion nested">Accordion at the bottom</Row>
          </Accordion.Root>
        </Row>
        <Row name="Accordion out of use" disabled>
          Accordion unreachable
        </Row>
        <Row name={`Accordion ${"unbroken".repeat(12)}`}>{`Accordion${"endless".repeat(20)}`}</Row>
      </Accordion.Root>
      <Accordion.Root className="rounded-none">
        <Accordion.Item>
          <Accordion.Header>
            <Accordion.Trigger className="font-normal">Accordion restyled</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>Accordion restyled content</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
      <Accordion.Root hiddenUntilFound>
        <Row name="Accordion searched">
          <span id="accordion-deep">Accordion buried word</span>
        </Row>
      </Accordion.Root>
      <Many />
    </>
  );
}
