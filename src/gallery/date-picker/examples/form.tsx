import { useState } from "react";
import { Button } from "../../../button";
import "../../../button/button.css";
import { DatePicker } from "../../../date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "../../../date-picker/icons";
import "../../../date-picker/date-picker.css";
import { Field, Form } from "../../../field";
import "../../../field/field.css";

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

export default function Permit() {
  const [sent, setSent] = useState("");
  return (
    <div className="date-picker-sheet date-picker-permit">
      <Form<{ visit: string }> onFormSubmit={(values) => setSent(values.visit)}>
        <Field.Root name="visit">
          <Field.Label>Day of the visit</Field.Label>
          {/* required: the form is not sent without a date, and a second press does not let it go */}
          <DatePicker.Root required>
            <DatePicker.Trigger icon={<CalendarIcon />}>
              <DatePicker.Value />
            </DatePicker.Trigger>
            <DatePicker.Content>
              {/* disabled here says which days cannot be chosen */}
              <DatePicker.Calendar
                disabled={{ before: today }}
                previousIcon={<PreviousIcon />}
                nextIcon={<NextIcon />}
              />
            </DatePicker.Content>
          </DatePicker.Root>
          <Field.Description>The reserve is open from today on.</Field.Description>
          <Field.Error match="valueMissing">A permit needs a day.</Field.Error>
        </Field.Root>
        <Button type="submit" data-variant="primary">
          Ask for the permit
        </Button>
      </Form>
      {/* what a form gets: the day as year-month-day */}
      <output>{sent ? `Asked for ${sent}.` : "Nothing sent yet."}</output>
    </div>
  );
}
