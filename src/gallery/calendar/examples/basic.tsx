import { useState } from "react";
import { Calendar } from "../../../calendar";
import { NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

const words = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });

export default function MeteorWatch() {
  const [night, setNight] = useState<Date>();
  return (
    <div className="calendar-sheet calendar-watch">
      {/* selected and onSelect are react-day-picker's: a second press on the day lets it go */}
      <Calendar
        mode="single"
        selected={night}
        onSelect={setNight}
        showOutsideDays
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
        labels={{ labelNav: () => "Months of the meteor watch" }}
      />
      <output>{night ? `We watch on ${words.format(night)}.` : "Pick a night for the meteors."}</output>
    </div>
  );
}
