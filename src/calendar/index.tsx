"use client"; // the engine holds state and has no directive of its own: without one a server component cannot render it
"use no memo";

import { useDirection } from "@base-ui/react/direction-provider";
import * as Engine from "@daypicker/react";
import { type ComponentType, createContext, type ReactElement, type ReactNode, useContext } from "react";

// The dates, the grid, the keyboard and the ARIA are react-day-picker's, and so are the props. This file only names
// the parts and places the slots: no styles and nothing optional beyond the engine may be imported here.

type Slots = {
  /** A sign for the button to the month before. Decorative: the button is already named. */
  previousIcon?: ReactNode;
  /** A sign for the button to the month after. */
  nextIcon?: ReactNode;
  /** A sign beside the month and year of `captionLayout="dropdown"`. */
  dropdownIcon?: ReactNode;
};

export type CalendarProps = Engine.DayPickerProps & Slots;

type Own = Slots & { components: Engine.DayPickerProps["components"] };

const OwnContext = createContext<Own>({ components: undefined });

// those that draw nothing of their own, or that only hand on to another of these, stay the engine's
type Part = Exclude<
  keyof Engine.CustomComponents,
  "Chevron" | "Dropdown" | "MonthsDropdown" | "Option" | "YearsDropdown"
>;

const sign = (node: ReactNode) => (
  <span data-part="calendar-icon" aria-hidden="true">
    {node}
  </span>
);

/** The engine's component, or the one given in `components`, with the name of the part. */
function part<Name extends Part>(
  key: Name,
  engines: Engine.CustomComponents[Name],
  name: string,
  extra?: (props: Record<string, unknown>, own: Own) => object | undefined,
): Engine.CustomComponents[Name] {
  // biome-ignore lint/correctness/noComponentHookFactories: called only for `parts`, so each is made once
  function Named(props: Record<string, unknown>) {
    const own = useContext(OwnContext);
    const Component = (own.components?.[key] ?? engines) as ComponentType<Record<string, unknown>>;
    return <Component data-part={`calendar-${name}`} {...props} {...extra?.(props, own)} />;
  }
  return Named as unknown as Engine.CustomComponents[Name];
}

function Chevron(props: Parameters<typeof Engine.Chevron>[0]) {
  const own = useContext(OwnContext);
  if (own.dropdownIcon && props.orientation === "down") return sign(own.dropdownIcon);
  const Component = own.components?.Chevron ?? Engine.Chevron;
  return <Component {...props} />;
}

// "December 15th" does not hold the "15" on the button, which is what speech input goes by (WCAG 2.5.3)
function dayLabels(locale: CalendarProps["locale"], labels: CalendarProps["labels"]): CalendarProps["labels"] {
  const said = locale?.labels?.labelDayButton ?? Engine.labelDayButton;
  if (typeof said !== "function") return labels;
  return { labelDayButton: (...args) => said(...args).replace(/(\d)(?:st|nd|rd|th|er)\b/, "$1"), ...labels };
}

const flag = (on: boolean | undefined) => (on ? "" : undefined);

const parts: Partial<Engine.CustomComponents> = {
  Root: part("Root", Engine.Root, "root"),
  Months: part("Months", Engine.Months, "months"),
  Month: part("Month", Engine.Month, "month"),
  Nav: part("Nav", Engine.Nav, "nav"),
  PreviousMonthButton: part("PreviousMonthButton", Engine.PreviousMonthButton, "previous", (_, own) =>
    own.previousIcon ? { children: sign(own.previousIcon) } : undefined,
  ),
  NextMonthButton: part("NextMonthButton", Engine.NextMonthButton, "next", (_, own) =>
    own.nextIcon ? { children: sign(own.nextIcon) } : undefined,
  ),
  MonthCaption: part("MonthCaption", Engine.MonthCaption, "caption"),
  CaptionLabel: part("CaptionLabel", Engine.CaptionLabel, "caption-label"),
  DropdownNav: part("DropdownNav", Engine.DropdownNav, "dropdowns"),
  Select: part("Select", Engine.Select, "select"),
  MonthGrid: part("MonthGrid", Engine.MonthGrid, "grid"),
  Weekdays: part("Weekdays", Engine.Weekdays, "weekdays"),
  Weekday: part("Weekday", Engine.Weekday, "weekday"),
  Weeks: part("Weeks", Engine.Weeks, "weeks"),
  Week: part("Week", Engine.Week, "week"),
  WeekNumberHeader: part("WeekNumberHeader", Engine.WeekNumberHeader, "week-number-header"),
  WeekNumber: part("WeekNumber", Engine.WeekNumber, "week-number"),
  // the engine marks a range with classes only
  Day: part("Day", Engine.Day, "day", (props) => {
    const { modifiers } = props as unknown as { modifiers: Engine.Modifiers };
    return {
      "data-range-start": flag(modifiers.range_start),
      "data-range-middle": flag(modifiers.range_middle),
      "data-range-end": flag(modifiers.range_end),
    };
  }),
  DayButton: part("DayButton", Engine.DayButton, "day-button"),
  Footer: part("Footer", Engine.Footer, "footer"),
  Chevron,
};

/** A month of days. Every prop of react-day-picker's `DayPicker`, under its own name, and three slots. */
export function Calendar({ previousIcon, nextIcon, dropdownIcon, ...props }: CalendarProps): ReactElement {
  const direction = useDirection();
  // only to say right to left: a `dir="ltr"` of ours would undo one inherited from the page
  const dir = props.dir ?? (direction === "rtl" ? "rtl" : undefined);
  return (
    <OwnContext value={{ previousIcon, nextIcon, dropdownIcon, components: props.components }}>
      <Engine.DayPicker
        {...(props as Engine.DayPickerProps)}
        {...(dir && { dir })}
        labels={dayLabels(props.locale, props.labels) ?? {}}
        components={{ ...props.components, ...parts }}
      />
    </OwnContext>
  );
}
