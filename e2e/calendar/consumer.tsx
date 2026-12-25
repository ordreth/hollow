import { Calendar, type CalendarProps } from "@ordreth/hollow/calendar";
import { DownIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/calendar/icons";
import { useState } from "react";

const december = { defaultMonth: new Date(2026, 11), today: new Date(2026, 11, 15) };
const crowd = Array.from({ length: 30 }, (_, index) => new Date(2030, index));
const signs = { previousIcon: <PreviousIcon />, nextIcon: <NextIcon /> };

// every button of every calendar says whose it is, so that no other component's test can meet it
const named = (name: string): Pick<CalendarProps, "id" | "labels"> => ({
  id: `calendar-${name}`,
  labels: {
    labelNav: () => `Calendar ${name} months`,
    labelPrevious: () => `Calendar ${name} month before`,
    labelNext: () => `Calendar ${name} month after`,
    labelGrid: (date) => `Calendar ${name} ${date.getMonth() + 1}/${date.getFullYear()}`,
    labelMonthDropdown: () => `Calendar ${name} month`,
    labelYearDropdown: () => `Calendar ${name} year`,
  },
});

export default function CalendarPart() {
  const [many, setMany] = useState(false);
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Calendar mode="single" {...december} {...signs} {...named("plain")} />
      <Calendar
        mode="range"
        {...december}
        {...named("range")}
        selected={{ from: new Date(2026, 11, 7), to: new Date(2026, 11, 9) }}
        disabled={new Date(2026, 11, 22)}
      />
      {/* the app's own classes have to win over the surface */}
      <Calendar {...december} {...named("restyled")} className="rounded-none p-10" />
      <Calendar mode="single" {...december} {...signs} {...named("sliding")} animate footer="Calendar footer" />
      <Calendar
        mode="single"
        {...december}
        {...signs}
        {...named("pair")}
        dropdownIcon={<DownIcon />}
        captionLayout="dropdown"
        startMonth={new Date(2000, 0)}
        endMonth={new Date(2040, 11)}
        numberOfMonths={2}
        showWeekNumber
      />
      <button type="button" onClick={() => setMany(!many)}>
        Calendar crowd
      </button>
      {many &&
        crowd.map((month) => (
          <Calendar key={month.getTime()} mode="single" month={month} {...named(`${month.getTime()}`)} />
        ))}
    </div>
  );
}
