import { DatePicker } from "@ordreth/hollow/date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/date-picker/icons";
import { springPopup } from "@ordreth/hollow/date-picker/motion";
import { Field, Form } from "@ordreth/hollow/field";
import { useState } from "react";

const crowd = Array.from({ length: 200 }, (_, index) => `Picker no. ${index}`);
const today = new Date(2026, 11, 15);
const signs = { previousIcon: <PreviousIcon />, nextIcon: <NextIcon /> };

export default function DatePickerPart() {
  const [sent, setSent] = useState("");
  const [many, setMany] = useState(false);
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Form<{ pickerday: string }> onFormSubmit={(values) => setSent(values.pickerday)}>
        <Field.Root name="pickerday" validationMode="onBlur">
          <Field.Label>Picker labelled</Field.Label>
          <DatePicker.Root required>
            <DatePicker.Trigger icon={<CalendarIcon />}>
              <DatePicker.Value placeholder="Picker empty" />
            </DatePicker.Trigger>
            <DatePicker.Content aria-label="Picker calendar">
              <DatePicker.Calendar today={today} {...signs} />
            </DatePicker.Content>
          </DatePicker.Root>
          <Field.Error match="valueMissing">Picker needs a day</Field.Error>
        </Field.Root>
        <button type="submit">Picker send</button>
        <output>Picker sent {sent}</output>
      </Form>
      <DatePicker.Root defaultValue={today}>
        <DatePicker.Trigger aria-label="Picker sprung" icon={<CalendarIcon />}>
          <DatePicker.Value />
        </DatePicker.Trigger>
        <DatePicker.Content render={springPopup} aria-label="Picker sprung calendar">
          <DatePicker.Calendar today={today} numberOfMonths={2} {...signs} />
        </DatePicker.Content>
      </DatePicker.Root>
      <DatePicker.Root>
        {/* the app's own classes have to win over the surface */}
        <DatePicker.Trigger aria-label="Picker restyled" className="rounded-none">
          <DatePicker.Value />
        </DatePicker.Trigger>
        <DatePicker.Content className="p-10" aria-label="Picker restyled calendar">
          <DatePicker.Calendar today={today} />
        </DatePicker.Content>
      </DatePicker.Root>
      <button type="button" onClick={() => setMany(!many)}>
        Picker crowd
      </button>
      {many &&
        crowd.map((name) => (
          <DatePicker.Root key={name}>
            <DatePicker.Trigger aria-label={name}>
              <DatePicker.Value />
            </DatePicker.Trigger>
            <DatePicker.Content aria-label={name}>
              <DatePicker.Calendar today={today} />
            </DatePicker.Content>
          </DatePicker.Root>
        ))}
    </div>
  );
}
