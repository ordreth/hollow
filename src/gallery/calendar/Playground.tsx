import type { DateRange } from "@daypicker/react";
import { useState } from "react";
import { Calendar, type CalendarProps } from "../../calendar";
import { DownIcon, NextIcon, PreviousIcon } from "../../calendar/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle as Flag } from "../ui/Controls";

const modes = ["single", "multiple", "range"] as const;
const captions = ["label", "dropdown"] as const;
const sheets = ["1", "2"] as const;
const words = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

export function Playground() {
  const [mode, setMode] = useState<(typeof modes)[number]>("single");
  const [caption, setCaption] = useState<(typeof captions)[number]>("label");
  const [months, setMonths] = useState<(typeof sheets)[number]>("1");
  const [one, setOne] = useState<Date>();
  const [some, setSome] = useState<Date[]>();
  const [span, setSpan] = useState<DateRange>();
  const [on, setOn] = useState({
    surface: true,
    chevrons: true,
    "outside days": false,
    "week numbers": false,
    "no weekends": false,
    "right to left": false,
    animate: true,
  });
  const flip = (key: keyof typeof on) => (next: boolean) => setOn({ ...on, [key]: next });
  const rtl = on["right to left"];

  const chosen =
    mode === "single"
      ? one && words.format(one)
      : mode === "multiple"
        ? some?.map((date) => words.format(date)).join(", ")
        : span?.from && `${words.format(span.from)} to ${span.to ? words.format(span.to) : "…"}`;

  const picked = {
    single: { mode: "single", selected: one, onSelect: setOne },
    multiple: { mode: "multiple", selected: some, onSelect: setSome },
    range: { mode: "range", selected: span, onSelect: setSpan },
  }[mode] as CalendarProps;

  const code = [
    'import { Calendar } from "@ordreth/hollow/calendar";',
    on.chevrons && 'import { DownIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/calendar/icons";',
    on.surface && 'import "@ordreth/hollow/calendar/calendar.css";',
    "",
    "<Calendar",
    `  mode="${mode}"`,
    "  selected={selected}",
    "  onSelect={setSelected}",
    caption !== "label" && `  captionLayout="${caption}"`,
    months !== "1" && `  numberOfMonths={${months}}`,
    on["outside days"] && "  showOutsideDays",
    on["week numbers"] && "  showWeekNumber",
    on["no weekends"] && "  disabled={{ dayOfWeek: [0, 6] }}",
    rtl && '  dir="rtl"',
    on.animate && "  animate",
    on.chevrons && "  previousIcon={<PreviousIcon />}",
    on.chevrons && "  nextIcon={<NextIcon />}",
    on.chevrons && caption !== "label" && "  dropdownIcon={<DownIcon />}",
    "/>",
  ];

  return (
    <div className="playground">
      <div className="stage calendar-stage">
        <Calendar
          {...picked}
          {...(!on.surface && { "data-bare": true })}
          captionLayout={caption}
          numberOfMonths={Number(months)}
          showOutsideDays={on["outside days"]}
          showWeekNumber={on["week numbers"]}
          {...(on["no weekends"] && { disabled: { dayOfWeek: [0, 6] } })}
          {...(rtl && { dir: "rtl" })}
          animate={on.animate}
          {...(on.chevrons && {
            previousIcon: <PreviousIcon />,
            nextIcon: <NextIcon />,
            dropdownIcon: <DownIcon />,
          })}
          labels={{
            labelNav: () => "Months of the playground",
            labelMonthDropdown: () => "Month in the playground",
            labelYearDropdown: () => "Year in the playground",
          }}
        />
        <output>{chosen || "Nothing chosen"}</output>
      </div>
      <div className="console">
        <Choice label="Mode" value={mode} options={modes} onChange={setMode} />
        <Choice label="Caption" value={caption} options={captions} onChange={setCaption} />
        <Choice label="Months" value={months} options={sheets} onChange={setMonths} />
        <fieldset>
          <legend>Layers and states</legend>
          {(Object.keys(on) as (keyof typeof on)[]).map((key) => (
            <Flag key={key} label={key.charAt(0).toUpperCase() + key.slice(1)} on={on[key]} onChange={flip(key)} />
          ))}
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
