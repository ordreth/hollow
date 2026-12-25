import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { OTPField, type RootProps } from "@ordreth/hollow/otp-field";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 100 }, (_, index) => `OTPField number ${index}`);

// `name` is what the boxes are called here, `sentAs` what a form is told
type BoxesProps = Partial<Omit<RootProps, "name">> & {
  name: string;
  box?: string | undefined;
  sentAs?: string | undefined;
};

function Boxes({ name, box, sentAs, length = 6, ...props }: BoxesProps) {
  return (
    <OTPField.Root length={length} name={sentAs} {...props}>
      <OTPField.Input className={box} />
      {Array.from({ length: length - 1 }, (_, index) => index + 2).map((place) => (
        <OTPField.Input key={place} className={box} aria-label={`${name}, character ${place} of ${length}`} />
      ))}
    </OTPField.Root>
  );
}

function One(props: BoxesProps) {
  return (
    <Field.Root>
      <Field.Label>{props.name}</Field.Label>
      <Boxes {...props} />
    </Field.Root>
  );
}

export default function OTPFieldPart() {
  const [sent, setSent] = useState("");
  const [posted, setPosted] = useState("");
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="OTPField plain" />
      {/* the app's own classes have to win over the surface */}
      <One name="OTPField restyled" box="rounded-none" />
      {/* more boxes than a narrow screen has room for at their own width, in two groups */}
      <Field.Root>
        <Field.Label>{`OTPField ${long}`}</Field.Label>
        <OTPField.Root length={8}>
          <OTPField.Input />
          {[2, 3, 4].map((place) => (
            <OTPField.Input key={place} aria-label={`OTPField wide, character ${place} of 8`} />
          ))}
          <OTPField.Separator />
          {[5, 6, 7, 8].map((place) => (
            <OTPField.Input key={place} aria-label={`OTPField wide, character ${place} of 8`} />
          ))}
        </OTPField.Root>
      </Field.Root>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <One name="OTPField mirrored" defaultValue="12" />
        </div>
      </DirectionProvider>
      {/* no Field: only the browser knows that this one is disabled */}
      <Fieldset.Root disabled>
        <label htmlFor="otp-field-closed">OTPField closed</label>
        <Boxes name="OTPField closed" id="otp-field-closed" defaultValue="40" />
      </Fieldset.Root>
      <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
        <Field.Root name="door" validate={(value) => (value === "000000" ? "OTPField run out" : null)}>
          <Field.Label>OTPField door</Field.Label>
          <Boxes name="OTPField door" required />
          <Field.Error match="valueMissing">OTPField missing</Field.Error>
          <Field.Error match="customError" />
        </Field.Root>
        <button type="submit">OTPField send</button>
        <output>OTPField sent {sent}</output>
      </Form>
      {/* a form of the browser's own */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setPosted(new URLSearchParams(new FormData(event.currentTarget) as never).toString());
        }}
      >
        <label htmlFor="otp-field-gate">OTPField gate</label>
        <Boxes name="OTPField gate" id="otp-field-gate" defaultValue="123456" sentAs="gate" />
        <button type="submit">OTPField post</button>
        <output>OTPField posted {posted}</output>
      </form>
      <button type="button" onClick={() => setMany(!many)}>
        OTPField hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} />)}
    </>
  );
}
