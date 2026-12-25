import { type CSSProperties, useState } from "react";
import { Accordion } from "../../accordion";
import { ChevronIcon } from "../../accordion/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one accordion
const W = 264;
const HEIGHT = 200;
const ROW = 46;
const BODY = 66;
const TOP = 16;

const drawers = [
  { name: "Specimen drawer", text: "A shell, pressed flat." },
  { name: "Second drawer", text: "A tooth, much too large." },
];

function Behaviour({ open }: { open: string | undefined }) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>h3 &gt; button</code>
      <code style={{ top: 26 }}>aria-expanded="{String(open === drawers[0]?.name)}"</code>
      <code style={{ top: 44 }}>aria-controls → Panel</code>
      <code style={{ top: 68 }}>role="region", named by the trigger</code>
      <code style={{ top: 92 }}>Enter and Space open and shut</code>
      <code style={{ top: 116 }}>one at a time, or multiple</code>
    </div>
  );
}

function Core({ open }: { open: string | undefined }) {
  let top = TOP;
  return (
    <div className="bones">
      {drawers.map(({ name }, index) => {
        const at = top;
        const shown = open === name;
        top += ROW + (shown ? BODY : 0);
        return (
          <div key={name}>
            <span style={{ top: at, width: W, height: ROW }}>{index ? "Item" : "Header · Trigger"}</span>
            {shown && <span style={{ top: at + ROW, left: 16, width: W - 32, height: BODY - 10 }}>Panel</span>}
          </div>
        );
      })}
    </div>
  );
}

function Surface({ open }: { open: string | undefined }) {
  return (
    <div data-part="accordion-root" style={{ position: "absolute", top: TOP, left: 0, width: W }}>
      {drawers.map(({ name, text }) => {
        const shown = open === name;
        return (
          <div key={name} data-part="accordion-item">
            <div data-part="accordion-header">
              <span data-part="accordion-trigger" data-panel-open={shown ? "" : undefined} style={{ height: ROW }}>
                {name}
                <span data-part="accordion-icon">
                  <ChevronIcon />
                </span>
              </span>
            </div>
            {shown && (
              <div data-part="accordion-panel" style={{ "--accordion-panel-height": `${BODY}px` } as CSSProperties}>
                <div data-part="accordion-body">{text}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Anatomy() {
  const [value, setValue] = useState<string[]>([drawers[0]?.name ?? ""]);
  const open = value[0];

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Opening, ARIA and find-in-page, from Base UI",
      hollow: true,
      node: <Behaviour open={open} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core open={open} /> },
    { name: "Surface", text: "accordion.css over data attributes", node: <Surface open={open} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Accordion.Root<string> value={value} onValueChange={setValue}>
          {drawers.map(({ name, text }) => (
            <Accordion.Item key={name} value={name}>
              <Accordion.Header>
                <Accordion.Trigger icon={<ChevronIcon />}>{name}</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content>{text}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        <p>Open a drawer, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
