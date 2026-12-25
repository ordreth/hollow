import type { DateRange } from "@daypicker/react";
import { useState } from "react";
import { Calendar } from "../../../calendar";
import { NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const inDays = (days: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
const booked = [{ from: inDays(9), to: inDays(12) }, inDays(20)];

export default function Cabin() {
  const [stay, setStay] = useState<DateRange>();
  const nights = stay?.from && stay.to ? Math.round((stay.to.getTime() - stay.from.getTime()) / 86_400_000) : 0;
  return (
    <div className="calendar-sheet calendar-cabin">
      <Calendar
        mode="range"
        selected={stay}
        onSelect={setStay}
        numberOfMonths={2}
        min={1}
        disabled={[{ before: today }, ...booked]}
        // a stay cannot run over somebody else's nights: the range starts again instead
        excludeDisabled
        modifiers={{ booked }}
        modifiersClassNames={{ booked: "calendar-booked" }}
        previousIcon={<PreviousIcon />}
        nextIcon={<NextIcon />}
        labels={{ labelNav: () => "Months of the cabin" }}
        footer={nights ? `${nights} nights in the cabin` : "Choose the day you arrive and the day you leave."}
      />
    </div>
  );
}
