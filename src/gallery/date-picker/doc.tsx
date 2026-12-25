import { DatePicker } from "../../date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "../../date-picker/icons";
import { springPopup } from "../../date-picker/motion";
import "../../date-picker/date-picker.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Ferry from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Lodge from "./examples/controlled";
import controlledSource from "./examples/controlled.tsx?raw";
import Permit from "./examples/form";
import formSource from "./examples/form.tsx?raw";
import Nascimento from "./examples/languages";
import languagesSource from "./examples/languages.tsx?raw";
import Logbook from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  return (
    <DatePicker.Root>
      <DatePicker.Trigger aria-label="Day to try the keys on" icon={<CalendarIcon />}>
        <DatePicker.Value />
      </DatePicker.Trigger>
      <DatePicker.Content render={springPopup} aria-label="Try the keys">
        <DatePicker.Calendar
          previousIcon={<PreviousIcon />}
          nextIcon={<NextIcon />}
          labels={{ labelNav: () => "Months to try the keys on" }}
        />
      </DatePicker.Content>
    </DatePicker.Root>
  );
}

export const doc: ComponentDoc = {
  importCode: `// the calendar's engine: install it next to the package
// npm install @daypicker/react
import { DatePicker } from "@ordreth/hollow/date-picker";
// only if you want them
import "@ordreth/hollow/date-picker/date-picker.css";
import { CalendarIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/date-picker/icons";
import { springPopup } from "@ordreth/hollow/date-picker/motion";`,
  Anatomy,
  Playground,
  examples: [
    {
      id: "basic",
      title: "In a field",
      text: "A label that names the button, and a calendar that opens on the chosen day.",
      Demo: Ferry,
      source: published(basicSource),
    },
    {
      id: "form",
      title: "In a form",
      text: "Required, checked on send, and sent as year-month-day under the field's name.",
      Demo: Permit,
      source: published(formSource),
    },
    {
      id: "controlled",
      title: "Held by you",
      text: "value and onValueChange: one day bounds the other.",
      Demo: Lodge,
      source: published(controlledSource),
      wide: true,
    },
    {
      id: "languages",
      title: "Another language, another year",
      text: "locale words the calendar and the trigger; the dropdowns reach far back.",
      Demo: Nascimento,
      source: published(languagesSource),
    },
    {
      id: "states",
      title: "Shut and mistaken",
      text: "A Field says when it is disabled or invalid, and the trigger shows it.",
      Demo: Logbook,
      source: published(statesSource),
    },
  ],
  keys: [
    { caps: ["Enter"], match: ["Enter"], does: "Open, on the chosen day. On a day: choose it and close" },
    { caps: ["Space"], match: [" "], does: "The same" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "The day before, the day after" },
    { caps: ["↑", "↓"], match: ["ArrowUp", "ArrowDown"], does: "The week before or after" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "The first and the last day of the week" },
    { caps: ["PgUp", "PgDn"], match: ["PageUp", "PageDown"], does: "The month before or after. With Shift, the year" },
    { caps: ["Tab"], match: ["Tab"], does: "From the day out of the calendar, which closes it" },
    { caps: ["Shift", "Tab"], match: ["Tab"], does: "From the day back to the month buttons" },
    { caps: ["Esc"], match: ["Escape"], does: "Close, and back to the button" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Root",
      text: "Holds the date. Takes the props of Popover.Root too.",
      props: [
        ["value, defaultValue", "Date | null", "The chosen day."],
        ["onValueChange", "(value: Date | null) => void", "Called when a day is chosen or let go."],
        ["name", "string", 'Sent with a form as "2026-12-25". Inside a Field, its name wins.'],
        ["required", "boolean", "A form is not sent without a date."],
        ["disabled", "boolean", "Nothing can be opened or sent."],
        ["locale, timeZone", "DayPickerLocale, string", "For the calendar and the trigger alike."],
        ["open, defaultOpen, onOpenChange", "as Popover", "Whether the calendar is open."],
      ],
    },
    {
      part: "Trigger",
      text: "The button that opens it, and a hidden input for the form. Name it with a Field.Label or an aria-label.",
      props: [["icon", "ReactNode", "A sign after the date. Decorative."]],
    },
    {
      part: "Value",
      text: "The date in the words of the locale.",
      props: [
        ["placeholder", 'ReactNode, "Choose a date" by default', "While there is none."],
        ["format", "Intl.DateTimeFormatOptions", 'How it is written. { dateStyle: "long" } by default.'],
      ],
    },
    {
      part: "Content",
      text: 'A Popover.Content, with its placement props. Named "Choose a date"; give it your own aria-label.',
      props: [["side, align, sideOffset…", "as Popover.Content", "Where it opens."]],
    },
    {
      part: "Calendar",
      text: "Calendar in single mode, on the date of the picker.",
      props: [["disabled, captionLayout, startMonth…", "as Calendar", "Every other prop of react-day-picker."]],
    },
  ],
  attributes: [
    ["data-part", "Always: date-picker-trigger, -value, -icon, -input, -content, and those of calendar and popover"],
    ["data-date-picker", "On the popup, which is a popover-popup"],
    ["data-placeholder", "On the value while there is no date"],
    ["data-popup-open", "On the trigger while the calendar is open"],
    ["data-invalid, data-disabled", "On the trigger, from its Field"],
  ],
};
