import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";
import { Slider } from "../../../slider";

const width = { width: "14rem" };

function Bar({ name }: { name: string }) {
  return (
    <>
      <Slider.Label>{name}</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </>
  );
}

export default function States() {
  return (
    <>
      <Slider.Root style={width} defaultValue={0}>
        <Bar name="At the start" />
      </Slider.Root>
      <Slider.Root style={width} defaultValue={100}>
        <Bar name="At the end" />
      </Slider.Root>
      <Slider.Root style={width} defaultValue={40} disabled>
        <Bar name="Disabled" />
      </Slider.Root>
      <Field.Root style={width} invalid>
        <Slider.Root defaultValue={70}>
          <Bar name="Invalid" />
        </Slider.Root>
        <Field.Error match>Too high.</Field.Error>
      </Field.Root>
      {/* a Field takes the word of the Fieldset around it */}
      <Fieldset.Root style={width} disabled>
        <Fieldset.Legend>Closed section</Fieldset.Legend>
        <Field.Root>
          <Slider.Root defaultValue={55}>
            <Bar name="In a disabled group" />
          </Slider.Root>
        </Field.Root>
      </Fieldset.Root>
    </>
  );
}
