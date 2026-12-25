import { useState } from "react";
import { Accordion } from "../../../accordion";
import "../../../accordion/accordion.css";

const stages = [
  { stage: "Entrance series", note: "Walking, then a crawl under the third arch." },
  { stage: "Great rift", note: "Two pitches. The second one swings." },
  { stage: "Streamway", note: "Knee deep, and louder than you expect." },
];

export default function Route() {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <>
      <div className="accordion-remote">
        <button type="button" onClick={() => setOpen(stages.map(({ stage }) => stage))}>
          Unfold the route
        </button>
        <button type="button" onClick={() => setOpen([])}>
          Fold the route
        </button>
        <output>
          {open.length} of {stages.length} open
        </output>
      </div>
      <Accordion.Root multiple value={open} onValueChange={setOpen}>
        {stages.map(({ stage, note }) => (
          <Accordion.Item key={stage} value={stage}>
            {/* biome-ignore lint/a11y/useHeadingContent: render gives it the level, the trigger is its content */}
            <Accordion.Header render={<h4 />}>
              <Accordion.Trigger>{stage}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>{note}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );
}
