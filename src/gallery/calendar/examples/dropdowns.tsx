import { useState } from "react";
import { Calendar } from "../../../calendar";
import { DownIcon, NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

const words = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export default function Birthday() {
  const [born, setBorn] = useState<Date>();
  return (
    <div className="calendar-sheet calendar-birthday">
      {/* months and years to jump to, between the two ends given */}
      <Calendar
        mode="single"
        selected={born}
        onSelect={setBorn}
        captionLayout="dropdown"
        startMonth={new Date(1930, 0)}
        endMonth={new Date()}
        defaultMonth={new Date(1990, 5)}
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
        dropdownIcon={<DownIcon />}
        labels={{
          labelNav: () => "Months of the birthday",
          labelMonthDropdown: () => "Month of birth",
          labelYearDropdown: () => "Year of birth",
        }}
      />
      <output>{born ? `Born on ${words.format(born)}.` : "When were you born?"}</output>
    </div>
  );
}
