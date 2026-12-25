import { useState } from "react";
import { Calendar } from "../../../calendar";
import { NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

const now = new Date();
// one full moon is known, and the next comes 29.53 days after it
const full = (date: Date) => {
  const days = (date.getTime() - Date.UTC(2000, 0, 21, 5)) / 86_400_000;
  return ((days % 29.53059) + 29.53059) % 29.53059 < 1;
};

export default function Observatory() {
  const [night, setNight] = useState<Date | undefined>(new Date(now.getFullYear(), now.getMonth(), 15));
  return (
    <div className="calendar-sheet calendar-observatory">
      <Calendar
        mode="single"
        required
        selected={night}
        onSelect={setNight}
        navLayout="around"
        showWeekNumber
        showOutsideDays
        fixedWeeks
        animate
        disabled={{ dayOfWeek: [1] }}
        modifiers={{ moon: full }}
        modifiersClassNames={{ moon: "calendar-moon" }}
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
      />
      <ul className="calendar-key">
        <li>A dot: full moon</li>
        <li>Faded: closed on Mondays</li>
      </ul>
    </div>
  );
}
