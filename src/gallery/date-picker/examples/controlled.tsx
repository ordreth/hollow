import { useState } from "react";
import { DatePicker } from "../../../date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "../../../date-picker/icons";
import "../../../date-picker/date-picker.css";
import { Field } from "../../../field";
import "../../../field/field.css";

const short = { weekday: "short", day: "numeric", month: "short" } as const;

export default function Lodge() {
  const [arrive, setArrive] = useState<Date | null>(null);
  const [leave, setLeave] = useState<Date | null>(null);
  const nights = arrive && leave ? Math.round((leave.getTime() - arrive.getTime()) / 86_400_000) : 0;
  return (
    <div className="date-picker-sheet date-picker-lodge">
      <div className="date-picker-pair">
        <Field.Root name="arrive">
          <Field.Label>Arriving</Field.Label>
          <DatePicker.Root
            value={arrive}
            onValueChange={(day) => {
              setArrive(day);
              // a departure before the arrival is no longer one
              if (day && leave && leave <= day) setLeave(null);
            }}
          >
            <DatePicker.Trigger icon={<CalendarIcon />}>
              <DatePicker.Value placeholder="Any day" format={short} />
            </DatePicker.Trigger>
            <DatePicker.Content aria-label="Choose the day of arrival">
              <DatePicker.Calendar previousIcon={<PreviousIcon />} nextIcon={<NextIcon />} />
            </DatePicker.Content>
          </DatePicker.Root>
        </Field.Root>
        <Field.Root name="leave" disabled={!arrive}>
          <Field.Label>Leaving</Field.Label>
          <DatePicker.Root value={leave} onValueChange={setLeave}>
            <DatePicker.Trigger icon={<CalendarIcon />}>
              <DatePicker.Value placeholder="Arrival first" format={short} />
            </DatePicker.Trigger>
            <DatePicker.Content aria-label="Choose the day of departure">
              <DatePicker.Calendar
                {...(arrive && { disabled: { before: new Date(arrive.getTime() + 86_400_000) } })}
                previousIcon={<PreviousIcon />}
                nextIcon={<NextIcon />}
              />
            </DatePicker.Content>
          </DatePicker.Root>
        </Field.Root>
      </div>
      <output>{nights ? `${nights} nights at the lodge.` : "Two days make a stay."}</output>
    </div>
  );
}
