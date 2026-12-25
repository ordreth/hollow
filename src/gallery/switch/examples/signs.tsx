import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";
import { Switch } from "../../../switch";
import { CheckIcon, CloseIcon } from "../../../switch/icons";
import "../../../switch/switch.css";

export default function Signs() {
  const [open, setOpen] = useState(true);
  const [night, setNight] = useState(false);
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Signs on the knob</Fieldset.Legend>
      <Field.Root name="hatch">
        <Field.Label>
          <Switch.Root checked={open} onCheckedChange={setOpen}>
            <Switch.Thumb>{open ? <CheckIcon /> : <CloseIcon />}</Switch.Thumb>
          </Switch.Root>
          Hatch open
        </Field.Label>
      </Field.Root>
      <Field.Root name="night">
        <Field.Label>
          <Switch.Root checked={night} onCheckedChange={setNight}>
            <Switch.Thumb>{night ? <Moon size="1em" /> : <Sun size="1em" />}</Switch.Thumb>
          </Switch.Root>
          Night light
        </Field.Label>
      </Field.Root>
      {/* a size of your own: the knob and its travel follow the two variables */}
      <Field.Root name="winch">
        <Field.Label>
          <Switch.Root style={{ "--switch-width": "4rem", "--switch-height": "2rem" } as object}>
            <Switch.Thumb />
          </Switch.Root>
          Winch power
        </Field.Label>
      </Field.Root>
    </Fieldset.Root>
  );
}
