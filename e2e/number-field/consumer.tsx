import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { NumberField, type RootProps } from "@ordreth/hollow/number-field";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 200 }, (_, index) => `NumberField number ${index}`);

function Box({ name, box, input }: { name: string; box?: string | undefined; input?: string | undefined }) {
  return (
    <NumberField.Group className={box}>
      <NumberField.Decrement aria-label={`${name} less`} />
      <NumberField.Input className={input} />
      <NumberField.Increment aria-label={`${name} more`} />
    </NumberField.Group>
  );
}

function One({
  name,
  box,
  input,
  ...props
}: RootProps & { name: string; box?: string | undefined; input?: string | undefined }) {
  return (
    <Field.Root>
      <Field.Label>{name}</Field.Label>
      <NumberField.Root defaultValue={40} {...props}>
        <Box name={name} box={box} input={input} />
      </NumberField.Root>
    </Field.Root>
  );
}

function Scrub({ name }: { name: string }) {
  return (
    <Field.Root>
      <NumberField.Root defaultValue={40}>
        <NumberField.ScrubArea>
          <Field.Label>{name}</Field.Label>
          <NumberField.ScrubAreaCursor />
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    </Field.Root>
  );
}

export default function NumberFieldPart() {
  const [sent, setSent] = useState("");
  const [posted, setPosted] = useState("");
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="NumberField plain" />
      {/* the app's own classes have to win over the surface */}
      <One name="NumberField restyled" box="rounded-none" input="text-left" />
      <One name={`NumberField ${long}`} />
      {/* no locale: the browser's */}
      <One name="NumberField native" defaultValue={1234.5} step="any" />
      <One name="NumberField brazil" defaultValue={1234.5} step="any" locale="pt-BR" />
      <Scrub name="NumberField drag" />
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <One name="NumberField mirrored" />
        </div>
      </DirectionProvider>
      {/* no Field: only the browser knows that this one is disabled */}
      <Fieldset.Root disabled>
        <NumberField.Root defaultValue={40}>
          <NumberField.ScrubArea>
            <span>NumberField closed handle</span>
          </NumberField.ScrubArea>
          <NumberField.Input aria-label="NumberField closed" />
        </NumberField.Root>
      </Fieldset.Root>
      <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
        <Field.Root name="depth" validate={(value) => (Number(value) > 50 ? "NumberField too deep" : null)}>
          <Field.Label>NumberField depth</Field.Label>
          <NumberField.Root defaultValue={80} locale="pt-BR" step="any">
            <NumberField.Input />
          </NumberField.Root>
          <Field.Error />
        </Field.Root>
        <button type="submit">NumberField send</button>
        <output>NumberField sent {sent}</output>
      </Form>
      {/* a form of the browser's own */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setPosted(new URLSearchParams(new FormData(event.currentTarget) as never).toString());
        }}
      >
        <NumberField.Root name="weight" defaultValue={1234.5} step="any" locale="pt-BR">
          <NumberField.Input aria-label="NumberField weight" />
        </NumberField.Root>
        <button type="submit">NumberField post</button>
        <output>NumberField posted {posted}</output>
      </form>
      <button type="button" onClick={() => setMany(!many)}>
        NumberField two hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} />)}
    </>
  );
}
