"use client"; // the parts share the date through a context: index.tsx stays without one, for server components

import { Field } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import type { Popover as Base } from "@base-ui/react/popover";
import { useRender } from "@base-ui/react/use-render";
import type { DayPickerProps, PropsBase } from "@daypicker/react";
import {
  type CSSProperties,
  createContext,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import { Calendar, type CalendarProps } from "../calendar";
import { Popover, type ContentProps as PopupProps } from "../popover";

type Picker = {
  value: Date | null;
  choose: (value: Date | null) => void;
  valueId: string;
  name: string | undefined;
  required: boolean;
  disabled: boolean;
  locale: DayPickerProps["locale"];
  timeZone: string | undefined;
};

const PickerContext = createContext<Picker | null>(null);

function usePicker(): Picker {
  const picker = useContext(PickerContext);
  if (!picker) throw new Error("A DatePicker part has to be inside DatePicker.Root.");
  return picker;
}

// an address or a server can hand over an invalid date, which cannot be formatted
const real = (date: Date | null | undefined) => (date && !Number.isNaN(date.getTime()) ? date : null);

/** The day as "2026-12-25", in the time zone the calendar shows. */
function isoDate(date: Date, timeZone: string | undefined): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    ...(timeZone && { timeZone }),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year").padStart(4, "0")}-${get("month")}-${get("day")}`;
}

export type RootProps = Omit<Base.Root.Props, "children"> & {
  /** The chosen day, or null for none. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  /** Sent with a form as "2026-12-25". Inside `Field.Root`, its `name` wins. */
  name?: string;
  /** A form is not sent without a date, and the chosen day cannot be pressed away. */
  required?: boolean;
  disabled?: boolean;
  /** A locale of react-day-picker, for the calendar and for the date on the trigger. English without one. */
  locale?: DayPickerProps["locale"];
  timeZone?: string;
  children?: ReactNode;
};

export function Root({
  value,
  defaultValue = null,
  onValueChange,
  name,
  required = false,
  disabled = false,
  locale,
  timeZone,
  actionsRef,
  children,
  ...props
}: RootProps): ReactElement {
  const [own, setOwn] = useState(defaultValue);
  const ownActions = useRef<Base.Root.Actions>(null);
  const actions = actionsRef ?? ownActions;
  const valueId = useId();
  const picker: Picker = {
    value: real(value === undefined ? own : value),
    choose(next) {
      setOwn(next);
      onValueChange?.(next);
      actions.current?.close();
    },
    valueId,
    name,
    required,
    disabled,
    locale,
    timeZone,
  };
  return (
    <PickerContext value={picker}>
      <Popover.Root {...props} actionsRef={actions}>
        {children}
      </Popover.Root>
    </PickerContext>
  );
}

// as Base UI hides the input of its Select: out of sight, and still there for a form to check and to point at
const unseen: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

export type TriggerProps = Base.Trigger.Props & {
  /** A sign after the date. Decorative: a trigger with nothing else takes an aria-label. */
  icon?: ReactNode;
};

/**
 * The button that opens the calendar. It is the control of a `Field`: labelled, described and marked invalid by it.
 * Beside it is an unseen input, which holds what the form sends and checks.
 */
export function Trigger({ icon, children, id, disabled: off, ...props }: TriggerProps): ReactElement {
  const picker = usePicker();
  const disabled = picker.disabled || off === true;
  return (
    <Field.Control
      {...(id !== undefined && { id })}
      {...(picker.name !== undefined && { name: picker.name })}
      value={picker.value ? isoDate(picker.value, picker.timeZone) : ""}
      disabled={disabled}
      render={(given) => {
        // typed as any element; Base UI means these for a control
        const {
          ref,
          name,
          value,
          onChange,
          onBlur,
          id: control,
          "aria-labelledby": label,
          ...field
        } = given as HTMLAttributes<HTMLElement> &
          Pick<InputHTMLAttributes<HTMLInputElement>, "name" | "value" | "disabled"> &
          Pick<typeof given, "ref">;
        // a name from a label alone would leave the chosen date unsaid: the button says both. An aria-label is read
        // through the button's own id, which is how it comes before the date
        const first = props["aria-label"] !== undefined ? control : label;
        const second = props["aria-label"] !== undefined ? picker.valueId : control;
        const theirs = mergeProps<"button">(field as object, props as object);
        return (
          <>
            <Popover.Trigger
              data-part="date-picker-trigger"
              {...(theirs as Base.Trigger.Props)}
              id={control}
              disabled={field.disabled === true}
              // the validation of a field reads it on leaving
              value={value}
              aria-labelledby={props["aria-labelledby"] ?? (first ? `${first} ${second}` : undefined)}
              // the field's own and the app's
              aria-describedby={
                [field["aria-describedby"], props["aria-describedby"]].filter(Boolean).join(" ") || undefined
              }
              onBlur={(event) => {
                props.onBlur?.(event);
                // going into the calendar is not leaving the field
                if (event.currentTarget.getAttribute("aria-expanded") !== "true") onBlur?.(event);
              }}
            >
              {children}
              {icon && (
                <span data-part="date-picker-icon" aria-hidden="true">
                  {icon}
                </span>
              )}
            </Popover.Trigger>
            <input
              data-part="date-picker-input"
              ref={ref}
              name={name}
              value={value}
              onChange={onChange}
              required={picker.required}
              disabled={field.disabled === true}
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              // a form focuses its first invalid input: that is the trigger's place
              onFocus={(event) => {
                const root = event.currentTarget.getRootNode() as Document | ShadowRoot;
                if (control) root.getElementById(control)?.focus();
              }}
              style={unseen}
            />
          </>
        );
      }}
    />
  );
}

export type ValueProps = useRender.ComponentProps<"span"> & {
  /** Said while there is no date. */
  placeholder?: ReactNode;
  /** How the date is written. `{ dateStyle: "long" }` without it. */
  format?: Intl.DateTimeFormatOptions;
};

/** The chosen date in the words of the locale, or the placeholder. */
export function Value({ placeholder = "Choose a date", format, render, ...props }: ValueProps): ReactElement {
  const { value, valueId, locale, timeZone } = usePicker();
  const written =
    value &&
    new Intl.DateTimeFormat(locale?.code ?? "en-US", {
      // the calendar above is Gregorian, and "ar-SA" or "th-TH" would write the date in another
      calendar: "gregory",
      ...(format ?? { dateStyle: "long" }),
      ...(timeZone && { timeZone }),
    }).format(value);
  return useRender({
    defaultTagName: "span",
    render,
    props: {
      "data-part": "date-picker-value",
      "data-placeholder": value ? undefined : "",
      id: valueId,
      ...props,
      children: written ?? placeholder,
    },
  });
}

export type ContentProps = PopupProps;

/** The popup, a `Popover.Content`. It is named "Choose a date" and takes the focus to the chosen day, or to today. */
export function Content({ children, initialFocus, ...props }: ContentProps): ReactElement {
  const inside = useRef<HTMLDivElement>(null);
  const day = () =>
    inside.current?.querySelector<HTMLElement>('[data-part="calendar-day-button"][tabindex="0"]') ?? true;
  return (
    <Popover.Content
      data-date-picker=""
      aria-label="Choose a date"
      align="start"
      initialFocus={initialFocus ?? day}
      {...props}
    >
      <div data-part="date-picker-content" ref={inside}>
        {children}
      </div>
    </Popover.Content>
  );
}

export type PickerCalendarProps = Omit<PropsBase, "mode" | "required" | "locale" | "timeZone"> &
  Pick<CalendarProps, "previousIcon" | "nextIcon" | "dropdownIcon">;

/** `Calendar` in single mode, on the date of the picker. `disabled` here says which days cannot be chosen. */
export function PickerCalendar(props: PickerCalendarProps): ReactElement {
  const { value, choose, required, locale, timeZone } = usePicker();
  const calendar = {
    ...(value && { defaultMonth: value }),
    ...props,
    mode: "single",
    required,
    selected: value ?? undefined,
    onSelect: (date: Date | undefined) => choose(date ?? null),
    ...(locale && { locale }),
    ...(timeZone && { timeZone }),
  };
  return <Calendar {...(calendar as CalendarProps)} />;
}
