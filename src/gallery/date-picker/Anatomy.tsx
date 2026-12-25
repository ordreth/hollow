import { useState } from "react";
import { DatePicker } from "../../date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "../../date-picker/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one picker
const W = 240;
const H = 236;
const POPUP = 52;
const CELL = 30;
const LEFT = (W - 7 * CELL) / 2;

const long = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
const two = (value: number) => String(value).padStart(2, "0");
const iso = (day: Date) => `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`;

const trigger = { left: LEFT, top: 4, width: 7 * CELL, height: 36 } as const;
const popup = { left: LEFT - 6, top: POPUP, width: 7 * CELL + 12, height: 5 * CELL + 12 } as const;

type Seen = { day: Date | null; open: boolean };

// the two weeks around the chosen day stand for the month
const week = (day: Date | null) => {
  const around = day ?? new Date();
  return Array.from({ length: 35 }, (_, index) => {
    const date = new Date(
      around.getFullYear(),
      around.getMonth(),
      1 - new Date(around.getFullYear(), around.getMonth(), 1).getDay() + index,
    );
    return date;
  });
};

function Behaviour({ day, open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 6 }}>aria-haspopup="dialog"</code>
      <code style={{ top: 28 }}>aria-expanded="{String(open)}"</code>
      <code style={{ top: 72 }}>role="dialog"</code>
      <code style={{ top: 94 }}>focus on the chosen day</code>
      <code style={{ top: 210 }}>&lt;input value="{day ? iso(day) : ""}"&gt;</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ position: "absolute", ...trigger, alignItems: "center", justifyContent: "center" }}>button</span>
      <span style={{ position: "absolute", ...popup, alignItems: "center", justifyContent: "center" }}>dialog</span>
    </div>
  );
}

function Surface({ day }: Seen) {
  return (
    <div className="date-picker-plane">
      <span data-part="date-picker-trigger" style={trigger}>
        <span data-part="date-picker-value" data-placeholder={day ? undefined : ""}>
          {day ? long.format(day) : "Choose a date"}
        </span>
      </span>
      <div data-part="popover-popup" style={popup} />
    </div>
  );
}

function Month({ day }: Seen) {
  return (
    <>
      {week(day).map((date, index) => (
        <span
          key={date.getTime()}
          data-part="calendar-day"
          data-selected={day && date.toDateString() === day.toDateString() ? "" : undefined}
          data-outside={date.getMonth() !== (day ?? new Date()).getMonth() ? "" : undefined}
          style={{
            position: "absolute",
            left: LEFT + (index % 7) * CELL,
            top: POPUP + 6 + Math.floor(index / 7) * CELL,
            width: CELL,
            height: CELL,
          }}
        >
          <span data-part="calendar-day-button" style={{ height: CELL }}>
            {date.getDate()}
          </span>
        </span>
      ))}
    </>
  );
}

function Sign() {
  return (
    <span style={{ position: "absolute", left: LEFT + 7 * CELL - 26, top: 14 }}>
      <CalendarIcon />
    </span>
  );
}

export function Anatomy() {
  const [day, setDay] = useState<Date | null>(() => new Date());
  const [open, setOpen] = useState(false);
  const seen = { day, open };

  // back to front
  const planes: Plane[] = [
    { name: "Behaviour", text: "A button, a dialog and a hidden input", hollow: true, node: <Behaviour {...seen} /> },
    { name: "Core", text: "Our Popover around our Calendar", hollow: true, node: <Core /> },
    { name: "Surface", text: "date-picker.css over data attributes", node: <Surface {...seen} /> },
    { name: "Calendar", text: "The month, from calendar/", node: <Month {...seen} /> },
    { name: "Icon", text: "date-picker/icons, in a slot", node: <Sign /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={H}>
      <div className="driver date-picker-driver">
        <DatePicker.Root value={day} onValueChange={setDay} onOpenChange={setOpen}>
          <DatePicker.Trigger icon={<CalendarIcon />} aria-label="Day of the specimen">
            <DatePicker.Value />
          </DatePicker.Trigger>
          <DatePicker.Content>
            <DatePicker.Calendar
              previousIcon={<PreviousIcon />}
              nextIcon={<NextIcon />}
              labels={{ labelNav: () => "Months of the specimen" }}
            />
          </DatePicker.Content>
        </DatePicker.Root>
        <p>Choose a day, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
