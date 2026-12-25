import { ptBR } from "@daypicker/react/locale";
import { DatePicker } from "../../../date-picker";
import { CalendarIcon, DownIcon, NextIcon, PreviousIcon } from "../../../date-picker/icons";
import "../../../date-picker/date-picker.css";

export default function Nascimento() {
  return (
    <div className="date-picker-sheet date-picker-born">
      {/* the locale words the calendar and the date on the trigger alike */}
      <DatePicker.Root locale={ptBR} name="nascimento" defaultValue={new Date(1990, 5, 12)}>
        <DatePicker.Trigger icon={<CalendarIcon />} aria-label="Data de nascimento">
          <DatePicker.Value placeholder="Escolha uma data" />
        </DatePicker.Trigger>
        <DatePicker.Content aria-label="Escolher a data de nascimento">
          <DatePicker.Calendar
            captionLayout="dropdown"
            startMonth={new Date(1930, 0)}
            endMonth={new Date()}
            previousIcon={<PreviousIcon />}
            nextIcon={<NextIcon />}
            dropdownIcon={<DownIcon />}
          />
        </DatePicker.Content>
      </DatePicker.Root>
    </div>
  );
}
