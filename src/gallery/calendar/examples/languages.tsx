import { arSA, ptBR } from "@daypicker/react/locale";
import { Calendar } from "../../../calendar";
import { NextIcon, PreviousIcon } from "../../../calendar/icons";
import "../../../calendar/calendar.css";

export default function Languages() {
  return (
    <div className="calendar-sheet calendar-languages">
      <div className="calendar-pair">
        {/* a locale of react-day-picker brings its words, its first day of the week and its labels */}
        <Calendar
          mode="single"
          locale={ptBR}
          previousIcon={<PreviousIcon />}
          nextIcon={<NextIcon />}
          labels={{ labelNav: () => "Meses em português" }}
        />
        {/* dir turns the month round, and the arrow keys with it */}
        <Calendar
          mode="single"
          locale={arSA}
          dir="rtl"
          numerals="arab"
          previousIcon={<PreviousIcon />}
          nextIcon={<NextIcon />}
          labels={{ labelNav: () => "أشهر بالعربية" }}
        />
      </div>
    </div>
  );
}
