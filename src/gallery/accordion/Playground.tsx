import { useState } from "react";
import { Accordion } from "../../accordion";
import { ChevronIcon } from "../../accordion/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const levels = ["h2", "h3", "h4"] as const;
const finds = [
  { find: "Fossil coral", text: "From when this hill was the floor of a warm sea." },
  { find: "Cave pearl", text: "A grain of sand, coated drop after drop until it is round." },
  { find: "Flint blade", text: "Somebody sat at the entrance and made it, long before the path." },
];

export function Playground() {
  const [level, setLevel] = useState<(typeof levels)[number]>("h3");
  const [on, setOn] = useState({
    surface: true,
    sign: true,
    multiple: false,
    disabled: false,
    lastDisabled: false,
    found: false,
  });
  const [open, setOpen] = useState<string[]>([]);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const Heading = level;

  const flags = [
    on.multiple && " multiple",
    on.disabled && " disabled",
    on.found && " hiddenUntilFound",
    " value={open} onValueChange={setOpen}",
  ]
    .filter(Boolean)
    .join("");
  const code = [
    'import { Accordion } from "@ordreth/hollow/accordion";',
    on.surface && 'import "@ordreth/hollow/accordion/accordion.css";',
    on.sign && 'import { ChevronIcon } from "@ordreth/hollow/accordion/icons";',
    "",
    `<Accordion.Root${flags}>`,
    "  {finds.map(({ name, text }) => (",
    `    <Accordion.Item key={name} value={name}${on.lastDisabled ? " disabled={name === last}" : ""}>`,
    `      <Accordion.Header${level === "h3" ? "" : ` render={<${level} />}`}>`,
    `        <Accordion.Trigger${on.sign ? " icon={<ChevronIcon />}" : ""}>{name}</Accordion.Trigger>`,
    "      </Accordion.Header>",
    "      <Accordion.Content>{text}</Accordion.Content>",
    "    </Accordion.Item>",
    "  ))}",
    "</Accordion.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage accordion-stage">
        <div className="accordion-card">
          <Accordion.Root<string>
            {...bare}
            multiple={on.multiple}
            disabled={on.disabled}
            hiddenUntilFound={on.found}
            value={open}
            onValueChange={setOpen}
          >
            {finds.map(({ find, text }, index) => (
              <Accordion.Item
                {...bare}
                key={find}
                value={find}
                disabled={on.lastDisabled && index === finds.length - 1}
              >
                <Accordion.Header {...bare} render={<Heading />}>
                  <Accordion.Trigger {...bare} icon={on.sign ? <ChevronIcon /> : undefined}>
                    {find}
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content {...bare}>{text}</Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
          {/* what each item knows, as its parts carry it */}
          <ul className="accordion-lamps" aria-hidden="true">
            {finds.map(({ find }, index) => (
              <li key={find} data-on={open.includes(find) || undefined}>
                data-index="{index}"
              </li>
            ))}
          </ul>
          <output>Open: {open.join(", ") || "nothing"}</output>
        </div>
      </div>
      <div className="console">
        <Choice label="Heading" value={level} options={levels} onChange={setLevel} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icon" on={on.sign} onChange={toggle("sign")} />
          <Toggle label="Multiple" on={on.multiple} onChange={toggle("multiple")} />
          <Toggle label="Disabled" on={on.disabled} onChange={toggle("disabled")} />
          <Toggle label="Last one disabled" on={on.lastDisabled} onChange={toggle("lastDisabled")} />
          <Toggle label="Find in page" on={on.found} onChange={toggle("found")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
