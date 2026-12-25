"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Content, PickerCalendar, Root, Trigger, Value } from "../internal/date-picker-parts";

// Our Popover around our Calendar, and a button that shows the date. No styles and nothing optional beyond the
// calendar's engine may be imported here.

export type {
  ContentProps,
  PickerCalendarProps as CalendarProps,
  RootProps,
  TriggerProps,
  ValueProps,
} from "../internal/date-picker-parts";

export const DatePicker: {
  Root: typeof Root;
  Trigger: typeof Trigger;
  Value: typeof Value;
  Content: typeof Content;
  Calendar: typeof PickerCalendar;
} = { Root, Trigger, Value, Content, Calendar: PickerCalendar };
