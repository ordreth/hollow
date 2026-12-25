import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Field, Fieldset } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

export default function Coffee() {
  return (
    // dir lays it out; DirectionProvider turns the left and right arrows around
    <DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar">
        <Field.Root name="coffee">
          <Fieldset.Root render={<RadioGroup.Root defaultValue="صغيرة" style={{ flexDirection: "row" }} />}>
            <Fieldset.Legend>القهوة</Fieldset.Legend>
            {["صغيرة", "وسط", "كبيرة"].map((name) => (
              <Field.Item key={name}>
                <Field.Label>
                  <RadioGroup.Item value={name} />
                  {name}
                </Field.Label>
              </Field.Item>
            ))}
          </Fieldset.Root>
        </Field.Root>
      </div>
    </DirectionProvider>
  );
}
