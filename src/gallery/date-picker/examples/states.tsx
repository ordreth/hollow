import { DatePicker } from "../../../date-picker";
import { CalendarIcon } from "../../../date-picker/icons";
import "../../../date-picker/date-picker.css";
import { Field } from "../../../field";
import "../../../field/field.css";

export default function Logbook() {
  return (
    <div className="date-picker-sheet date-picker-states">
      <Field.Root disabled>
        <Field.Label>Sealed entry</Field.Label>
        <DatePicker.Root defaultValue={new Date(2024, 2, 9)}>
          <DatePicker.Trigger icon={<CalendarIcon />}>
            <DatePicker.Value />
          </DatePicker.Trigger>
          <DatePicker.Content>
            <DatePicker.Calendar />
          </DatePicker.Content>
        </DatePicker.Root>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>Entry with a mistake</Field.Label>
        <DatePicker.Root>
          <DatePicker.Trigger icon={<CalendarIcon />}>
            <DatePicker.Value placeholder="No date" />
          </DatePicker.Trigger>
          <DatePicker.Content>
            <DatePicker.Calendar />
          </DatePicker.Content>
        </DatePicker.Root>
        <Field.Error match>The log has no entry for that day.</Field.Error>
      </Field.Root>
    </div>
  );
}
