import { useState } from "react";
import { Calendar } from "../../calendar";
import { NextIcon, PreviousIcon } from "../../calendar/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one month
const CELL = 32;
const W = 7 * CELL;
const HEAD = 2 * CELL;
const H = HEAD + 6 * CELL;

const long = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const at = (column: number, top: number) =>
  ({ position: "absolute", left: column * CELL, top, width: CELL, height: CELL }) as const;

type Seen = { month: Date; day: Date | undefined };

/** Where each day of a month lies, Sunday first. */
function places(month: Date) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  return Array.from({ length: count }, (_, index) => {
    const slot = first + index;
    return { day: index + 1, style: at(slot % 7, HEAD + Math.floor(slot / 7) * CELL) };
  });
}

const chosen = (month: Date, day: Date | undefined) =>
  day && day.getMonth() === month.getMonth() && day.getFullYear() === month.getFullYear() ? day.getDate() : 0;

function Behaviour({ month, day }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 4 }}>role="grid"</code>
      <code style={{ top: 30 }}>aria-label="{long.format(month)}"</code>
      <code style={{ top: 100 }}>arrows, Page Up, Home…</code>
      <code style={{ top: 126 }}>
        {chosen(month, day) ? `aria-selected on ${chosen(month, day)}` : "nothing selected"}
      </code>
    </div>
  );
}

function Dates({ month }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 180 }}>react-day-picker</code>
      <code style={{ top: 206 }}>{places(month).length} days, locale, time zone</code>
    </div>
  );
}

function Core({ month }: Seen) {
  return (
    <div className="bones">
      {places(month).map(({ day, style }) => (
        <span key={day} style={{ ...style, alignItems: "center", justifyContent: "center", padding: 0 }}>
          td
        </span>
      ))}
    </div>
  );
}

function Surface({ month, day: picked }: Seen) {
  return (
    <>
      <span data-part="calendar-caption" style={{ position: "absolute", left: 0, top: 0, width: W, minHeight: CELL }}>
        {long.format(month)}
      </span>
      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((name, column) => (
        <span
          key={name}
          data-part="calendar-weekday"
          style={{ ...at(column, CELL), display: "grid", placeItems: "center" }}
        >
          {name}
        </span>
      ))}
      {places(month).map(({ day, style }) => (
        <span
          key={day}
          data-part="calendar-day"
          data-selected={chosen(month, picked) === day ? "" : undefined}
          style={style}
        >
          <span data-part="calendar-day-button">{day}</span>
        </span>
      ))}
    </>
  );
}

function Chevrons() {
  return (
    <>
      {[PreviousIcon, NextIcon].map((Icon, index) => (
        <span key={Icon.name} style={{ ...at(index * 6, 0), display: "grid", placeItems: "center" }}>
          <Icon />
        </span>
      ))}
    </>
  );
}

export function Anatomy() {
  const [month, setMonth] = useState(() => new Date());
  const [day, setDay] = useState<Date | undefined>(() => new Date());
  const seen = { month, day };

  // back to front
  const planes: Plane[] = [
    { name: "Behaviour", text: "A grid with a roving focus", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Dates", text: "react-day-picker counts the days", hollow: true, node: <Dates {...seen} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core {...seen} /> },
    { name: "Surface", text: "calendar.css over data attributes", node: <Surface {...seen} /> },
    { name: "Chevrons", text: "calendar/icons, mirrored right to left", node: <Chevrons /> },
  ];

  return (
    <div className="calendar-anatomy">
      <Exploder planes={planes} width={W} height={H}>
        <div className="driver calendar-driver">
          <Calendar
            mode="single"
            month={month}
            onMonthChange={setMonth}
            selected={day}
            onSelect={setDay}
            previousIcon={<PreviousIcon />}
            nextIcon={<NextIcon />}
            labels={{ labelNav: () => "Months of the specimen" }}
          />
          <p>Pick a day or turn the month, and every layer follows.</p>
        </div>
      </Exploder>
    </div>
  );
}
