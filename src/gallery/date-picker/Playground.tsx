import { useState } from "react";
import { DatePicker } from "../../date-picker";
import { CalendarIcon, DownIcon, NextIcon, PreviousIcon } from "../../date-picker/icons";
import { springPopup } from "../../date-picker/motion";
import { Stage, usePosition } from "../ui/Stage";

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({
    surface: true,
    icons: true,
    motion: true,
    dropdowns: false,
    required: false,
    "two months": false,
    disabled: false,
  });
  // takes the surface off this one picker only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { DatePicker } from "@ordreth/hollow/date-picker";',
    on.surface && 'import "@ordreth/hollow/date-picker/date-picker.css";',
    on.icons && 'import { CalendarIcon, NextIcon, PreviousIcon } from "@ordreth/hollow/date-picker/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/date-picker/motion";',
    "",
    `<DatePicker.Root name="day"${on.required ? " required" : ""}${on.disabled ? " disabled" : ""}>`,
    `  <DatePicker.Trigger aria-label="Day of the crossing"${on.icons ? " icon={<CalendarIcon />}" : ""}>`,
    "    <DatePicker.Value />",
    "  </DatePicker.Trigger>",
    `  <DatePicker.Content side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    "    <DatePicker.Calendar",
    on.icons && "      previousIcon={<PreviousIcon />}",
    on.icons && "      nextIcon={<NextIcon />}",
    on.dropdowns && '      captionLayout="dropdown"',
    on["two months"] && "      numberOfMonths={2}",
    "    />",
    "  </DatePicker.Content>",
    "</DatePicker.Root>",
  ];

  return (
    <Stage
      name="picker"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <DatePicker.Root required={on.required} disabled={on.disabled}>
          <DatePicker.Trigger {...bare} aria-label="Day of the crossing" {...(on.icons && { icon: <CalendarIcon /> })}>
            <DatePicker.Value />
          </DatePicker.Trigger>
          <DatePicker.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            aria-label="Choose the day of the crossing"
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            <DatePicker.Calendar
              {...(on.icons && {
                previousIcon: <PreviousIcon />,
                nextIcon: <NextIcon />,
                dropdownIcon: <DownIcon />,
              })}
              captionLayout={on.dropdowns ? "dropdown" : "label"}
              numberOfMonths={on["two months"] ? 2 : 1}
              labels={{
                labelNav: () => "Months of the playground",
                labelMonthDropdown: () => "Month in the playground",
                labelYearDropdown: () => "Year in the playground",
              }}
            />
          </DatePicker.Content>
        </DatePicker.Root>
      )}
    </Stage>
  );
}
