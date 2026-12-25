import { DatePicker } from "../../../date-picker";
import { CalendarIcon, NextIcon, PreviousIcon } from "../../../date-picker/icons";
import { springPopup } from "../../../date-picker/motion";
import "../../../date-picker/date-picker.css";
import { Field } from "../../../field";
import "../../../field/field.css";

export default function Ferry() {
  return (
    <div className="date-picker-sheet date-picker-ferry">
      {/* a Field.Label names the trigger, and the date is read after the name */}
      <Field.Root name="sailing">
        <Field.Label>Sailing day</Field.Label>
        <DatePicker.Root>
          <DatePicker.Trigger icon={<CalendarIcon />}>
            <DatePicker.Value placeholder="When do we cast off?" />
          </DatePicker.Trigger>
          <DatePicker.Content render={springPopup}>
            <DatePicker.Calendar previousIcon={<PreviousIcon />} nextIcon={<NextIcon />} />
          </DatePicker.Content>
        </DatePicker.Root>
      </Field.Root>
    </div>
  );
}
