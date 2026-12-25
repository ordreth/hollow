import { useState } from "react";
import { Calendar } from "../../../calendar";
import { NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

export default function Market() {
  const [days, setDays] = useState<Date[]>();
  return (
    <div className="calendar-sheet calendar-market">
      <Calendar
        mode="multiple"
        max={4}
        selected={days}
        onSelect={setDays}
        // the market is shut on Sundays
        disabled={{ dayOfWeek: [0] }}
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
        labels={{ labelNav: () => "Months of the market" }}
        footer={`${days?.length ?? 0} of 4 stalls taken`}
      />
    </div>
  );
}
