import { useState } from "react";
import { Calendar } from "../../calendar";
import { NextIcon, PreviousIcon } from "../../calendar/icons";
import "../../calendar/calendar.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import MeteorWatch from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Birthday from "./examples/dropdowns";
import dropdownsSource from "./examples/dropdowns.tsx?raw";
import Languages from "./examples/languages";
import languagesSource from "./examples/languages.tsx?raw";
import Market from "./examples/multiple";
import multipleSource from "./examples/multiple.tsx?raw";
import Cabin from "./examples/range";
import rangeSource from "./examples/range.tsx?raw";
import Observatory from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [day, setDay] = useState<Date>();
  return (
    <div className="calendar-sheet calendar-keys">
      <Calendar
        mode="single"
        selected={day}
        onSelect={setDay}
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
        labels={{ labelNav: () => "Months to try the keys on" }}
      />
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `// react-day-picker is the engine: install it next to the package
// npm install @daypicker/react
import { Calendar } from "@ordreth/hollow/calendar";
// only if you want them
import "@ordreth/hollow/calendar/calendar.css";
import { DownIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/calendar/icons";`,
  Anatomy,
  Playground,
  playgroundText: "The props are react-day-picker's own: change them and see the month answer.",
  examples: [
    {
      id: "single",
      title: "One day",
      text: "mode, selected and onSelect. Without onSelect the calendar keeps the choice itself.",
      Demo: MeteorWatch,
      source: published(basicSource),
    },
    {
      id: "multiple",
      title: "A handful of days",
      text: "Up to four, and none on a Sunday.",
      Demo: Market,
      source: published(multipleSource),
    },
    {
      id: "range",
      title: "A stay",
      text: "Two months, a first and a last day, and nights that are already taken.",
      Demo: Cabin,
      source: published(rangeSource),
      wide: true,
    },
    {
      id: "dropdowns",
      title: "A year far away",
      text: "captionLayout turns the month and the year into native selects.",
      Demo: Birthday,
      source: published(dropdownsSource),
    },
    {
      id: "states",
      title: "Weeks, moons and shut days",
      text: "Week numbers, the days of the months around, a modifier of your own, and an animated turn.",
      Demo: Observatory,
      source: published(statesSource),
    },
    {
      id: "languages",
      title: "Other languages",
      text: "A locale brings its words and labels; dir turns the grid and the arrow keys.",
      Demo: Languages,
      source: published(languagesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "To the two buttons, then into the month: one stop for all its days" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "The day before, the day after" },
    { caps: ["↑", "↓"], match: ["ArrowUp", "ArrowDown"], does: "The same day of the week before or after" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "The first and the last day of the week" },
    {
      caps: ["PgUp", "PgDn"],
      match: ["PageUp", "PageDown"],
      does: "The month before or after. With Shift, the year",
    },
    { caps: ["Shift", "←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "The month before or after" },
    { caps: ["Shift", "↑", "↓"], match: ["ArrowUp", "ArrowDown"], does: "The year before or after" },
    { caps: ["Enter"], match: ["Enter"], does: "Choose the day, or let it go" },
    { caps: ["Space"], match: [" "], does: "The same" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Calendar",
      text: "react-day-picker's DayPicker with named parts: every prop of it, under its own name and type. daypicker.dev lists them all.",
      props: [
        ["mode", '"single" | "multiple" | "range"', "What can be chosen. Without it the month is only read."],
        ["selected, onSelect", "by mode", "The chosen days. With onSelect they are yours to hold."],
        ["disabled", "Matcher | Matcher[]", "Days that cannot be chosen."],
        ["month, defaultMonth, onMonthChange", "Date", "The month shown."],
        ["numberOfMonths", "number", "Months side by side."],
        ["captionLayout", '"label" | "dropdown" | …', "Words, or selects for month and year."],
        ["locale, timeZone, dir", "DayPickerLocale, string, string", "Language, clock and direction."],
        ["components", "Partial<CustomComponents>", "Your own parts. They are handed data-part."],
        ["previousIcon, nextIcon, dropdownIcon", "ReactNode", "Signs for the buttons and the dropdowns. Decorative."],
      ],
    },
  ],
  attributes: [
    [
      "data-part",
      "Always: calendar-root, -months, -month, -nav, -previous, -next, -caption, -grid, -day, -day-button…",
    ],
    ["data-selected", "On a chosen day"],
    ["data-today", "On today"],
    ["data-disabled", "On a day that cannot be chosen"],
    ["data-outside", "On a day of the month before or after"],
    ["data-range-start, -middle, -end", "On the days of a range"],
    ["--calendar-cell", "A variable on the root: the height and width of a day"],
  ],
};
