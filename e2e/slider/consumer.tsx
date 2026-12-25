import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { Slider } from "@ordreth/hollow/slider";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 200 }, (_, index) => `Slider number ${index}`);

function Bar({ thumb }: { thumb?: string }) {
  return (
    <Slider.Control>
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb className={thumb} />
      </Slider.Track>
    </Slider.Control>
  );
}

function One({ name, orientation }: { name: string; orientation?: "vertical" }) {
  return (
    <Slider.Root defaultValue={40} orientation={orientation}>
      <Slider.Label>{name}</Slider.Label>
      <Slider.Value />
      <Bar />
    </Slider.Root>
  );
}

export default function SliderPart() {
  const [sent, setSent] = useState("");
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="Slider plain" />
      {/* in a row that does not stretch it, and with nothing written: it still has a width */}
      <div className="flex">
        <Slider.Root defaultValue={40}>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb aria-label="Slider unsized" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>
      <Slider.Root defaultValue={[20, 80]}>
        <Slider.Label>Slider price</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} aria-label="Slider price from" />
            <Slider.Thumb index={1} aria-label="Slider price to" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      {/* the app's own classes have to win over the surface */}
      <Slider.Root defaultValue={40}>
        <Slider.Label>Slider restyled</Slider.Label>
        <Bar thumb="rounded-none" />
      </Slider.Root>
      <One name={`Slider ${long}`} />
      <One name="Slider tall" orientation="vertical" />
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <One name="Slider mirrored" />
        </div>
      </DirectionProvider>
      {/* no Field: only the browser knows that this one is disabled */}
      <Fieldset.Root disabled>
        <One name="Slider closed" />
      </Fieldset.Root>
      <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
        <Field.Root name="depth" validate={(value) => (Number(value) > 50 ? "Slider too deep" : null)}>
          <Field.Label>Slider depth</Field.Label>
          <Slider.Root defaultValue={80}>
            <Slider.Value />
            <Bar />
          </Slider.Root>
          <Field.Error />
        </Field.Root>
        <button type="submit">Slider send</button>
        <output>Slider sent {sent}</output>
      </Form>
      <button type="button" onClick={() => setMany(!many)}>
        Slider two hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} />)}
    </>
  );
}
